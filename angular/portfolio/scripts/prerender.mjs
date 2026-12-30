// Turns the built app into static HTML, one file per language, so crawlers and link previews get
// the full page and its meta tags without running JavaScript. Also writes sitemap.xml.
// Runs last in `npm run build`, after the browser build and the server bundle.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const browserDir = join(root, 'dist/portfolio');
const serverDir = join(root, 'dist-server');

const { LANGUAGES, absoluteUrl, renderPage } = createRequire(import.meta.url)(
  join(serverDir, 'main.js')
);

// [ngsReveal] hides its host until ScrollReveal runs in the browser. In the static HTML that would
// leave most of the page invisible until the scripts have loaded.
const showRevealedElements = (html) => html.replaceAll(/ style="visibility: ?hidden;?"/g, '');

// A page that silently lost its content or meta tags should fail the build, not reach Google.
function check(html, { code, path }) {
  const required = [
    `<html lang="${code}"`,
    '<h1',
    `<link rel="canonical" href="${absoluteUrl(path)}"`,
    '<meta name="description"',
    'application/ld+json',
  ];
  const missing = required.filter((part) => !html.includes(part));

  if (missing.length || /visibility: ?hidden/.test(html)) {
    throw new Error(
      `Prerendered ${path} is broken. Missing: ${missing.join(', ') || 'none'}; ` +
        `hidden elements left: ${/visibility: ?hidden/.test(html)}`
    );
  }
}

const template = await readFile(join(browserDir, 'index.html'), 'utf8');

for (const language of LANGUAGES) {
  const html = showRevealedElements(await renderPage(language.path, template));
  check(html, language);

  const file = join(browserDir, language.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`Prerendered ${language.path}`);
}

const urls = LANGUAGES.map(({ path }) => `  <url><loc>${absoluteUrl(path)}</loc></url>`);
await writeFile(
  join(browserDir, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
);

await rm(serverDir, { recursive: true });
