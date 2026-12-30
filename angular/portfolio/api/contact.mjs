// POST /api/contact: turns the contact form into an email, sent through the Rackhost mailbox in
// SMTP_USER / SMTP_PASSWORD (Vercel environment variables). The recipient is fixed, so the
// endpoint cannot be used to mail anyone else.
import nodemailer from 'nodemailer';

const RECIPIENT = 'viktorszoke@viktorszoke.com';

// Same limits as the maxlength attributes in main-page.component.html.
const MAX_LENGTH = { name: 100, email: 254, phone: 50, subject: 150, message: 5000 };
const REQUIRED = ['name', 'email', 'message'];

// Angular's own EMAIL_REGEXP (@angular/forms), so the form and the server accept the same addresses.
// It allows a single plain address only; nodemailer silently drops a malformed Reply-To.
const EMAIL =
  /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export async function POST(request) {
  const fields = await readFields(request);

  if (!fields) {
    return respond(400);
  }

  const { SMTP_USER, SMTP_PASSWORD } = process.env;

  if (!SMTP_USER || !SMTP_PASSWORD) {
    console.error('Contact form: SMTP_USER or SMTP_PASSWORD is not set.');
    return respond(500);
  }

  const transport = nodemailer.createTransport({
    host: 'smtp.rackhost.hu',
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    // The defaults run into minutes, and the visitor is waiting for the answer.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({
      // The mailbox has to be the sender; the visitor is who a reply goes to.
      from: { name: 'Portfolio contact form', address: SMTP_USER },
      to: RECIPIENT,
      replyTo: { name: fields.name, address: fields.email },
      subject: fields.subject || `Website contact from ${fields.name}`,
      text: [
        `Name: ${fields.name}`,
        `Email: ${fields.email}`,
        `Phone: ${fields.phone || '-'}`,
        '',
        fields.message,
      ].join('\n'),
    });
  } catch (error) {
    // Codes only: the server's reply text can quote the message, which does not belong in the log.
    const { code, command, responseCode } = error;
    console.error('Contact form: sending failed.', { code, command, responseCode });
    return respond(502);
  }

  return respond(204);
}

// The trimmed fields, or null when the request is not a valid submission.
async function readFields(request) {
  const body = await request.json().catch(() => null);

  // `website` is the honeypot: visitors never see it, simple bots fill it in. It is refused rather
  // than silently dropped, so a visitor whose browser autofilled it learns the message did not go.
  if (!body || body.website) {
    return null;
  }

  const fields = {};

  for (const [name, maxLength] of Object.entries(MAX_LENGTH)) {
    const value = body[name] ?? '';

    if (typeof value !== 'string' || value.length > maxLength) {
      return null;
    }

    fields[name] = value.trim();
  }

  const complete = REQUIRED.every((name) => fields[name]);
  return complete && EMAIL.test(fields.email) ? fields : null;
}

function respond(status) {
  return new Response(null, { status });
}
