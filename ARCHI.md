# ARCHI.md — PortfolioPage

_Last updated: 2026-12-30_

Personal portfolio site of Viktor Szőke. The live app is the Angular project in
`angular/portfolio/`. **All commands and paths below are relative to `angular/portfolio/`**
unless they start with the repo root.

Everything else at the repo root (`Build/`, `Build v2.0/`, `Good freelancer Template/`,
`Nuno Theme Starter Files/`, `Parallax Website Files/`, `3-Complete Responsive …/`, the `.zip`
files) is old static templates and earlier builds. They are not wired into the Angular app.

## Stack

- Angular 15 (NgModule-based, not standalone), TypeScript 4.9, SCSS.
- Tailwind 3 is configured (`tailwind.config.js`, `@tailwind` directives in `src/styles.scss`),
  but the templates use hand-written BEM-style classes, not Tailwind utilities. Tailwind's
  preflight reset is still active, so headings/lists start unstyled.
- `ngx-scrollreveal` + `scrollreveal` for reveal-on-scroll (`[ngsReveal]` directive; the
  global script is loaded via `angular.json` → `scripts`).
- `@vercel/analytics` is injected once in `AppComponent`.
- `@angular/material` is installed and its prebuilt theme is in `angular.json` styles, but no
  Material component is currently used (see the orphaned dialog below).
- Fonts: system font stack first (SF Pro on Apple devices), Inter from Google Fonts as fallback.
  Boxicons (unpkg CDN, `index.html`) provides the `bx` icon classes.

## Startup and config

- `src/main.ts` bootstraps `AppModule`; `app-routing.module.ts` lazy-loads `MainPageModule` on
  `''` and redirects everything else there. There is only one page, in three languages, each on
  its own URL: `/` (English), `/de`, `/hu` (see "SEO and prerendering").
- `src/main.server.ts` + `app/app.server.module.ts` render the same app in Node. They run only at
  build time (`scripts/prerender.mjs`); production serves static files.
- No environments/config files in the app. The only configuration is the contact form's mailbox:
  `SMTP_USER` and `SMTP_PASSWORD`, environment variables of the Vercel project, read by
  `api/contact.mjs` (see "Contact form").

## SEO and prerendering

- `npm run build` = `ng build` (browser bundle) → `ng run portfolio:server` (Node bundle in
  `dist-server/`, deleted afterwards) → `scripts/prerender.mjs`, which writes
  `dist/portfolio/index.html`, `de/index.html`, `hu/index.html` and `sitemap.xml`. The script
  fails the build when a page comes out without its `h1`, canonical, description or JSON-LD: the
  router swallows errors thrown while rendering, so an empty page would otherwise go unnoticed.
- The language follows the URL, not the visitor, because Google indexes one language per URL.
  `languageMatcher` (`i18n/language-route.ts`) is one route for all languages on purpose: the
  router then reuses the component, so scroll position and form input survive a switch.
  `preferredLanguageGuard` sends a visitor who arrives at `/` to their stored or device language;
  only on the first navigation, otherwise picking English could bounce back.
- `SeoService` (`seo/seo.service.ts`) owns the language-dependent part of `<head>`: title,
  description, canonical, hreflang, `og:*` texts and the JSON-LD graph (WebSite, ProfilePage,
  Person, one Service per `copy.websites.services` item). The language-independent tags are in
  `index.html`. The site's host is the `SITE_ORIGIN` constant there; `robots.txt` and the
  `og:image` in `index.html` repeat it.
- Adding a language: a `LANGUAGES` entry (with `path` and `locale`) and its `PageCopy`. Routes,
  hreflang, prerendering and the sitemap follow from `LANGUAGES`.
- Trap: with `<base href="/">` a bare `href="#work"` points at `/#work`, which leaves `/hu`. Use
  `sectionHref(id)` for in-page links.
- Trap: code that runs during rendering has no real browser. `window`, `navigator`,
  `localStorage` and `matchMedia` need an `isPlatformBrowser` check; use the injected `DOCUMENT`
  instead of the global `document`; domino has no `dataset` (use `setAttribute`).
- Trap: `[ngsReveal]` puts `visibility: hidden` on its host until ScrollReveal runs. The prerender
  script strips it from the static HTML. The hero has no `[ngsReveal]`: it is already on screen
  when the app takes over, so a reveal would blink it.
- Anything that depends on the date is frozen at build time in the static HTML until the app
  starts (years of experience, footer year). Seasonal looks are off while prerendering.
- `@angular/platform-server` must have exactly the version of the other `@angular/*` packages (its
  peer dependencies are exact), hence the pinned version in `package.json`.

## Contact form

- The form POSTs JSON to `/api/contact` (`MainPageService.sendContactMessage`). `api/contact.mjs`
  is a Vercel function: it checks the fields and sends the email with `nodemailer` through
  `smtp.rackhost.hu:465`, logged in as `SMTP_USER`. That mailbox is the sender, the recipient is
  hard-coded, and the visitor is the `Reply-To`. An empty subject becomes
  "Website contact from <name>".
- Answers have no body: 204 sent, 400 refused fields, 500 missing environment variables, 502 the
  mail server refused or did not answer. The page shows the same error text for all failures. The
  Vercel function log has the reason for a 500 or 502 (error codes only: the mail server's reply
  text can quote the visitor's message); a 400 is not logged.
- It is `.mjs` on purpose: `package.json` has no `"type": "module"`, and a `.ts` file there would
  be compiled with the Angular `tsconfig.json`.
- The field length limits are in two places that must match: `MAX_LENGTH` in `api/contact.mjs` and
  the `maxlength` attributes in the template. The email pattern in `api/contact.mjs` is a copy of
  Angular's `EMAIL_REGEXP`. If they drift apart, the server refuses what the form accepts.
- Spam protection is a honeypot field (`website`, moved off screen by `.contact-form__trap`) and
  the field checks. There is no captcha and no rate limit.
- Trap: `ng serve` does not run `api/`, so sending fails there with a 404.

## Hosting and security headers

- Deployed on Vercel. The Vercel project settings are not in the repo; the only `package.json`
  is in `angular/portfolio/`, so that is the project root, and the build comes from Vercel's
  framework detection. `vercel.json` (in `angular/portfolio/`) sets nothing but `headers` and
  `trailingSlash: false` (`/hu/` redirects to `/hu`, the canonical form); keep build command and
  output directory out of it unless the detected defaults stop fitting. Vercel has to run
  `npm run build` (its default when the script exists); a bare `ng build` still works but ships
  the page without prerendered HTML and sitemap. The detection expects a single folder in `dist/`,
  which is why the server bundle goes to `dist-server/`.
- The site lives on `www.viktorszoke.com`; the bare domain redirects there.
- `vercel.json` sends the same header set as WealthCalc on every path: CSP, `Referrer-Policy`,
  `X-Content-Type-Options`, `X-Frame-Options`, `Permissions-Policy`,
  `Cross-Origin-Opener-Policy`. Two deliberate differences:
  - `Referrer-Policy` is `strict-origin-when-cross-origin`, not `no-referrer`. It was needed by
    FormSubmit, the contact form's former backend; nothing in the repo depends on it any more.
  - No inline-script hashes: the built HTML has no inline script to run (see the trap below). The
    JSON-LD is a data block, which `script-src` does not cover.
- The CSP lists every external origin the page uses. **A new external resource needs a CSP entry
  in the same change**, or it is blocked in production only (`ng serve` sends no CSP):
  - `style-src` / `font-src`: Google Fonts (`fonts.googleapis.com` CSS, `fonts.gstatic.com`
    files; the production build inlines the font CSS into `index.html`, the font files still
    come from gstatic) and Boxicons on `unpkg.com` (CSS plus its relative font files).
    `'unsafe-inline'` in `style-src` is needed for Angular's component `<style>` tags and the
    inlined font CSS.
  - `connect-src 'self'`: CV download, `/api/contact`, Vercel Analytics beacons.
  - `script-src 'self'`: Vercel Analytics loads `/_vercel/insights/script.js` from our own
    origin in production builds.
  - `img-src data:`: the Material prebuilt theme contains `data:` SVGs.
- Trap: Angular's critical-CSS inlining (on by default in production) emits
  `<link … media="print" onload="this.media='all'">`. `script-src 'self'` blocks that inline
  handler, so the stylesheet would stay `media="print"` and the page would render unstyled. The
  production configuration in `angular.json` therefore sets
  `optimization.styles.inlineCritical: false`; do not turn it back on without adding
  `'unsafe-hashes'` and the handler's hash to the CSP.
- `form-action 'none'`: the contact form is sent by `HttpClient`; `ngSubmit` prevents the native
  submit. A form that really navigates would need its target listed there.

## Layout

```
api/contact.mjs                    Vercel function behind the contact form (see "Contact form")
src/
  index.html, styles.scss          global shell + ALL page styles (see Conventions)
  favicon.svg / favicon.ico /      site icon: "VS" monogram on the hero gradient. The SVG is the
  apple-touch-icon.png             source; the .ico (16+32) and the 180px touch icon are rasters
                                   of it (touch icon without rounded corners, iOS adds them).
                                   New root-level files must also be listed in angular.json assets.
  og-image.png                     link preview image, 1200x630; source: scripts/og-image.html
  robots.txt                       points to the generated sitemap.xml
  main.server.ts                   entry of the build-time renderer
  assets/                          images, CV pdf (portrait.webp is the one used by the hero)
  assets/illustrations/            hand-written SVG mockups (project cards, About); see Conventions.
                                   The older PNGs/JPG in assets/ (robot, language-exam, webshop-*,
                                   portre*, portfolio1) are not referenced by the app.
  app/
    app.module.ts / app-routing    root, lazy route to main-page
    pages/main-page/
      main-page.component.*        the whole one-page site: header, hero, websites, work, about,
                                   contact
      main-page.service.ts         CV download, project data, contact form POST
      models/project.model.ts      Project interface
      i18n/translations.ts         ALL page copy, per language (en/de/hu)
      i18n/language.service.ts     active language, stored pick, device language
      i18n/language-route.ts       URL matcher for /, /de, /hu + first-visit redirect
      seo/seo.service.ts           <html lang>, title, meta, canonical, hreflang, JSON-LD
      social-links.ts              SOCIAL_LINKS: footer icons + sameAs in the JSON-LD
      components/ambient-background/   fixed, pointer-reactive background
      directives/spotlight.directive.ts  per-element cursor highlight
      seasonal/                    date-driven holiday looks (see Reusable inventory)
        seasonal-theme.model.ts    theme ids, date windows, resolveSeasonalTheme(), easterSunday()
        seasonal-theme.service.ts  active look -> <html data-season>
        seasonal-theme.component   <app-seasonal-theme>, fixed decoration layer, renders the active theme
        themes/<id>/               one component per look: decoration markup + the look's styles
        particles.ts               scatter(): deterministic particle layout for snow/confetti/bats
      components/project-dialog/   ORPHANED: not declared in any module, not built
```

`dist/`, `dist-server/`, `.angular/` and `node_modules/` are generated.

## Reusable inventory

- `MainPageService` (`pages/main-page/main-page.service.ts`)
  - `getProjects(language)` — merges the language-independent project data at the bottom of
    the file (id, tags, image, optional `link`) with that language's project copy from
    `i18n/translations.ts`. The array order is the card order: the live side projects
    (HowLongToBuild, WealthCalc) come first, then the client work. Ids are not positions.
    A project with a public site gets `link: { href, label }` (`ProjectLink` in
    `models/project.model.ts`); `label` is the bare host shown as the link text, so it is not
    translated. The card then renders `.project-card__link` (new tab, `aria-label` with
    `copy.opensInNewTab`). Of the client projects only
    Agricultural Monitoring (dfarm.eu) has a `link`.
  - `sendContactMessage(payload)` — POSTs to `/api/contact`; completes on success and errors on any
    refusal (see "Contact form").
  - `downloadCV()` — fetches `assets/Viktor_Szoke_CV.pdf` as a blob and triggers a download.
- `LanguageService` (`pages/main-page/i18n/language.service.ts`) — `current`, `copy` (the
  active `PageCopy`), `currentPath`, `languages`. `use()` sets the language and is called from the
  route parameter only; to switch, navigate to the language's `path`. `remember()` stores an
  explicit pick in `localStorage` as `portfolio.language`. `preferred()` is what `/` redirects to:
  the stored pick, then the first supported entry of `navigator.languages` (matched on the primary
  subtag, so `de-AT` → `de`), then `FALLBACK_LANGUAGE` (English).
- `i18n/translations.ts` — `PageCopy` interface and one object per language. Adding a string
  means adding it to the interface, so every language fails to compile until it is filled in.
  Project copy is keyed by `ProjectId`, a literal union, for the same reason: add the id there
  when adding a project. Strings that need a value take a function (`hero.lead(years)`).
  `documentTitle` and `metaDescription` are the search result: keep them near 60 / 155 characters.
- `AmbientBackgroundComponent` (`<app-ambient-background>`) — fixed full-viewport layer. It
  writes three CSS custom properties on `document.documentElement`, eased toward the pointer
  in a `requestAnimationFrame` loop that runs outside `NgZone` and stops once settled:
  - `--pointer-x`, `--pointer-y`: 0..1 viewport-relative pointer position;
  - `--hue`: derived from the position, clamped by construction to 215..320. The hero headline
    gradient (`.gradient-text`) uses it for text colour, so keep the range clear of cyan/green
    (contrast on the light background); its lightness is the `--gradient-lightness` token.
  Any element can read these (the hero headline gradient and the portrait parallax do).
  Defaults are declared on `:root` in `styles.scss`, so they are valid before the first move
  and under `prefers-reduced-motion` (where the component does not track at all).
- `SpotlightDirective` (`[appSpotlight]`) — sets `--spot-x` / `--spot-y` (px, element-relative)
  on its host on pointer move, outside `NgZone`. Pair it with CSS that reads those vars
  (see `.project-card::before`). Use this instead of a `HostListener('mousemove')`, which would
  run change detection on every mouse event.

- Seasonal looks (`pages/main-page/seasonal/`):
  - `SEASONAL_THEME_IDS` (priority order) + `SEASON_WINDOWS` (a `Record`, so a new id without a
    date window does not compile) in `seasonal-theme.model.ts`. Windows are local-time calendar
    days, inclusive; a window whose end is before its start wraps over New Year. Current set:
    `gta` (temporary, until `GTA_CAMPAIGN_END` = 2026-12-01), `christmas` 12-01..12-26,
    `new-year` 12-30..01-02, `easter` Good Friday..Easter Monday (`easterSunday(year)`),
    `halloween` 10-25..10-31.
  - `SeasonalThemeService` — `active`: the look the date picks, read once on load. It writes
    `<html data-season="<id>">` and removes the attribute when no look is active.
  - Each look is its own component in `themes/<id>/`, declared in `MainPageModule` and switched in
    `SeasonalThemeComponent`. It uses `ViewEncapsulation.None` and re-themes the page by
    overriding the `:root` tokens under `:root[data-season='<id>']`, and supplies the headline
    gradient through `--season-gradient` (read by `.gradient-text` in `styles.scss`, so the
    `forced-colors` override there still wins). Its decoration markup sits in the fixed layer
    between the ambient background and the page (`z-index: 0`), always `aria-hidden`.
  - Decoration that stays put must not cover text. Anything anchored to the bottom edge keeps
    under ~4rem (the footer text's bottom padding at the end of the page): the Easter egg row is
    55% sunk, the Halloween pumpkins are 3.6rem tall. Full-size pieces (Easter nest eggs, big
    pumpkins) only appear from `min-width: 1400px`, where the margins beside the 108rem
    container are >= 16rem wide.
  - Theme stylesheets sit near the 2 kB `anyComponentStyle` budget. Custom property values are
    not minified, so token values in the larger ones are written without spaces; the pumpkin SVG
    carries its fills inline, like the illustrations do.
  - The dark-only looks (`gta`, `halloween`) override `--text-soft` / `--hairline` / `--field`
    with a more specific selector than the global `prefers-contrast: more` rules, so they carry
    their own `prefers-contrast: more` block.
  - Trap: Angular 15 does not remove a component's styles from `<head>` when it is destroyed, so
    every page-level rule in a theme stylesheet must be scoped under `:root[data-season='<id>']`;
    an unscoped rule would leak into any look that replaces it. Keyframes are
    global too, so they are prefixed `season-`.
  - A look that overrides `--accent` needs a dark-scheme value too (or forces dark itself):
    `--accent` is the button background (white text, >= 4.5:1) and also the `:focus-visible`
    ring, which needs >= 3:1 against `--surface-solid`. A dark accent that suits the light
    scheme (e.g. `#3a2fb0`) drops to ~2:1 on the dark background.
  - Particles that travel across the screen (snow, confetti, bats) are hidden under
    `prefers-reduced-motion` (the global rule would leave them piled up at the start position);
    the Easter eggs only bob in place, so they stay and stand still. The whole decoration layer
    is hidden under `forced-colors: active`, where fills and glyphs turn the same colour as text.
  - Text scrolls over every part of the decoration layer, so no decoration pixel may get brighter
    than about sRGB 78 per channel (where `--text-soft` still has 4.5:1). Dark silhouettes can be
    fully opaque; light sources are dimmed by opacity. The GTA scene (`themes/gta/gta-scene.ts`,
    an inline SVG: sky, striped sun, skyline with lit windows, sea, palms) documents the opacities.
  - Removal marker: `REMOVE-AFTER-2026-12` (GTA VI look). `grep -rn REMOVE-AFTER-2026-12 src`
    lists every spot.

## Conventions

- Page styles live in the global `src/styles.scss`, not in component SCSS. Component styles
  are kept tiny because of the `anyComponentStyle` budget (2 kB warn / 10 kB error in
  `angular.json`).
- `html { font-size: 62.5% }`, so `1rem = 10px`. Sizes are written in `rem` with that in mind.
- Colours are CSS custom properties on `:root` with a `prefers-color-scheme: dark` override.
  Do not hard-code colours in rules; add a token.
  Seasonal looks override these tokens (see the seasonal entry above) instead of restyling
  rules; the dark-only looks (`gta`, `halloween`) also set `color-scheme: dark`.
- Motion respects `prefers-reduced-motion` (CSS media query + the checks in
  `MainPageComponent` and `AmbientBackgroundComponent`).
- High-frequency DOM listeners (pointer/scroll animation) run outside `NgZone` and write CSS
  variables directly instead of binding through the template.
- No user-facing string in templates or component code: it goes into `PageCopy` for all three
  languages. Copy is short, first person, plain. Hungarian uses the Hungarian name order
  (`Szőke Viktor`).
- Lists rendered from copy use `trackBy` (`trackById` / `trackByIndex`), so a language switch
  updates text in place instead of recreating nodes, which would make ScrollReveal hide and
  re-animate them.
- Form results are stored as a status (`submitStatus`), not as a message string, so the text
  follows a language switch.
- Illustrations (`assets/illustrations/*.svg`) are standalone SVGs in the page palette (`#0071e3`
  → `#b14be6` brand gradient, hairline greys, the status colours of the `:root` tokens). CSS custom
  properties do not reach into an `<img>`, so each file carries its own
  `@media (prefers-color-scheme: dark)` block; keep the two palettes in sync with `styles.scss` by
  hand. No text inside them (it would not be translated); they are decorative, so `alt=""`.
  Corners come from CSS `border-radius`, not from the SVG, so they stay right at every size.

### Accessibility (normative for new markup)

- Target: WCAG 2.2 AA. Text contrast >= 4.5:1 against `--bg`/`--field` in both themes; do not
  dim secondary text with `opacity` (that is what broke the "optional" labels and the
  placeholder before), use a token.
- Every section has a heading; where the visible label is only an eyebrow, the eyebrow itself
  is the `h2` (`.section-heading h2.eyebrow` keeps it looking the same).
- Decorative icons (`<i class="bx">`) get `aria-hidden="true"`; icon-only controls get an
  `aria-label` from `PageCopy`. Links with `target="_blank"` append `copy.opensInNewTab`.
- Lists styled with `list-style: none` (Tailwind preflight does this to every `ul`) need
  `role="list"`, otherwise Safari/VoiceOver stops announcing them as lists.
- Focus: `main` and the sections have `tabindex="-1"`. `scrollToElement()` moves focus with
  the scroll and the skip link focuses `main`. Code that scrolls to a control must not rely on
  `focus()` alone: it scrolls minimally and can leave the control under the sticky header, so
  focus with `preventScroll` and then `scrollIntoView` (which honours `scroll-padding-top`).
- Escape closes the mobile menu and returns focus to its toggle (`onEscape`).
- Form: `required` accepts a value of only spaces, so required text fields also have
  `[pattern]="notBlank"`. Required fields carry `aria-invalid` + `aria-describedby="contact-form-error"` once
  touched and invalid; a failed submit focuses the first invalid field. While sending, the
  submit button uses `aria-disabled` (not `disabled`, which would drop keyboard focus) and
  `submitContactForm` ignores repeat submits.
- `prefers-contrast: more` firms up `--text-soft`, `--hairline`, `--field`;
  `forced-colors: active` replaces the gradient text and adds borders to shapes that are
  otherwise drawn only with background/shadow. Transparent outlines (not `outline: none`) on
  focused inputs, so forced-colors mode still shows focus.
- Touch targets >= 24x24 CSS px (WCAG 2.5.8); the menu toggle is 44x44.

## Build and verification

```bash
npm install
npm run build         # production build + prerendering; this is the check that matters
npx ng build          # browser bundle only, no prerendered HTML
npx ng serve          # dev server on :4200
```

`ng serve` sends none of the `vercel.json` headers, so a CSP problem only shows on a Vercel
deploy (or a local static server that applies them) — check the browser console there.

Known broken / noisy:

- `app.component.spec.ts` still contains the CLI scaffold test that looks for `.content span`
  ("portfolio app is running!"). `AppComponent`'s template is only `<router-outlet>`, so that
  assertion cannot pass; `ng test` is not a usable signal until the spec is fixed.
- `ng build` prints Tailwind's "No utility classes were detected" warning, because no template
  uses Tailwind utilities. Harmless.
