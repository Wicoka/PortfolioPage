import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { SeoService } from '../seo/seo.service';
import {
  FALLBACK_LANGUAGE,
  isLanguage,
  Language,
  LanguageOption,
  LANGUAGES,
  PageCopy,
  TRANSLATIONS,
} from './translations';

const STORAGE_KEY = 'portfolio.language';

export const languageOption = (code: Language): LanguageOption =>
  LANGUAGES.find((option) => option.code === code) as LanguageOption;

/**
 * Holds the active language and its copy. The URL decides the language (`/`, `/de`, `/hu`), so
 * every translation can be indexed; MainPageComponent passes it on through use().
 */
@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  readonly languages = LANGUAGES;

  private currentLanguage: Language = FALLBACK_LANGUAGE;

  constructor(
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly seo: SeoService
  ) {}

  get current(): Language {
    return this.currentLanguage;
  }

  get copy(): PageCopy {
    return TRANSLATIONS[this.currentLanguage];
  }

  get currentPath(): string {
    return languageOption(this.currentLanguage).path;
  }

  use(language: Language): void {
    this.currentLanguage = language;
    this.seo.apply(languageOption(language));
  }

  // Only for an explicit pick in the language switch; opening a language's URL is not one.
  remember(language: Language): void {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be blocked (private mode, disabled cookies); the choice just won't stick.
    }
  }

  /** The visitor's earlier pick, then the device language, then English. */
  preferred(): Language {
    if (!isPlatformBrowser(this.platformId)) {
      return FALLBACK_LANGUAGE;
    }

    return this.readStoredLanguage() ?? this.detectDeviceLanguage() ?? FALLBACK_LANGUAGE;
  }

  // navigator.languages is the device's preference order, e.g. ['de-AT', 'en-US'];
  // the first one we support wins, matched on the primary subtag.
  private detectDeviceLanguage(): Language | null {
    const preferred = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];

    for (const tag of preferred) {
      const primary = tag?.split('-')[0].toLowerCase();

      if (isLanguage(primary)) {
        return primary;
      }
    }

    return null;
  }

  private readStoredLanguage(): Language | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return isLanguage(stored) ? stored : null;
    } catch {
      return null;
    }
  }
}
