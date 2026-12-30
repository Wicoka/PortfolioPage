import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlMatcher } from '@angular/router';
import { LanguageService, languageOption } from './language.service';
import { FALLBACK_LANGUAGE, LANGUAGES } from './translations';

/**
 * Matches `/` and one path per translated language (`/de`, `/hu`). One route for all of them, so
 * the router keeps the component on a language switch: scroll position and a half-written
 * message in the contact form survive.
 */
export const languageMatcher: UrlMatcher = (segments) => {
  if (segments.length === 0) {
    return { consumed: [] };
  }

  const language = LANGUAGES.find(({ path }) => path === `/${segments[0].path}`);

  return segments.length === 1 && language
    ? { consumed: segments, posParams: { language: segments[0] } }
    : null;
};

/**
 * Someone arriving at `/` gets their own language. Only on the first navigation: later `/` means
 * the visitor picked English. Crawlers report English or nothing, so they stay on `/`.
 */
export const preferredLanguageGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const preferred = inject(LanguageService).preferred();

  if (router.navigated || route.paramMap.has('language') || preferred === FALLBACK_LANGUAGE) {
    return true;
  }

  // Same query (campaign parameters) and fragment, other path.
  const target = router.parseUrl(state.url);
  target.root = router.parseUrl(languageOption(preferred).path).root;
  return target;
};
