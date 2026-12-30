import 'zone.js/node';

import { renderModule } from '@angular/platform-server';

import { AppServerModule } from './app/app.server.module';

// Used only at build time, by scripts/prerender.mjs. There is no server in production.
export { LANGUAGES } from './app/pages/main-page/i18n/translations';
export { absoluteUrl } from './app/pages/main-page/seo/seo.service';

export const renderPage = (url: string, document: string): Promise<string> =>
  renderModule(AppServerModule, { url, document });
