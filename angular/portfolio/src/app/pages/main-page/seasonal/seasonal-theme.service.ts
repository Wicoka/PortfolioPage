import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { resolveSeasonalTheme, SeasonalThemeId } from './seasonal-theme.model';

/**
 * The active seasonal look. Writes it to <html data-season="…">, which is the only thing
 * the theme components' styles key on. The date is read once, on load. Always off while
 * prerendering, or the static HTML would keep the look of the day it was built.
 */
@Injectable({
  providedIn: 'root',
})
export class SeasonalThemeService {
  readonly active: SeasonalThemeId | null;

  constructor(@Inject(DOCUMENT) document: Document, @Inject(PLATFORM_ID) platformId: object) {
    const root = document.documentElement;
    this.active = isPlatformBrowser(platformId) ? resolveSeasonalTheme(new Date()) : null;

    if (this.active) {
      root.setAttribute('data-season', this.active);
    } else {
      root.removeAttribute('data-season');
    }
  }
}
