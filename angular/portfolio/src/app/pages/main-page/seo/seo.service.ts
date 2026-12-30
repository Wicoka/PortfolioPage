import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  FALLBACK_LANGUAGE,
  Language,
  LanguageOption,
  LANGUAGES,
  PageCopy,
  TRANSLATIONS,
} from '../i18n/translations';
import { SOCIAL_LINKS } from '../social-links';

// The host the site is served from; the bare domain redirects here.
const SITE_ORIGIN = 'https://www.viktorszoke.com';

export const absoluteUrl = (path: string): string => new URL(path, SITE_ORIGIN).href;

/**
 * Everything in <head> that depends on the language: title, description, canonical and hreflang
 * links, Open Graph texts and the JSON-LD. Prerendering bakes the result into each language's HTML.
 */
@Injectable({
  providedIn: 'root',
})
export class SeoService {
  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly title: Title,
    private readonly meta: Meta
  ) {}

  apply(language: LanguageOption): void {
    const copy = TRANSLATIONS[language.code];
    const url = absoluteUrl(language.path);

    this.document.documentElement.lang = language.code;
    this.title.setTitle(copy.documentTitle);
    this.meta.updateTag({ name: 'description', content: copy.metaDescription });
    this.meta.updateTag({ property: 'og:title', content: copy.documentTitle });
    this.meta.updateTag({ property: 'og:description', content: copy.metaDescription });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: language.locale });

    this.setLink('link[rel="canonical"]', { rel: 'canonical', href: url });

    for (const { code, path } of LANGUAGES) {
      this.setAlternate(code, path);

      if (code === FALLBACK_LANGUAGE) {
        this.setAlternate('x-default', path);
      }
    }

    this.setStructuredData(structuredData(language.code, copy, url));
  }

  private setAlternate(hreflang: string, path: string): void {
    this.setLink(`link[hreflang="${hreflang}"]`, {
      rel: 'alternate',
      hreflang,
      href: absoluteUrl(path),
    });
  }

  private setLink(selector: string, attributes: Record<string, string>): void {
    const link = this.document.head.querySelector(selector) ?? this.append('link');

    for (const [name, value] of Object.entries(attributes)) {
      link.setAttribute(name, value);
    }
  }

  // A data block, not a script to run, so the CSP's script-src does not apply to it.
  private setStructuredData(data: object): void {
    const type = 'application/ld+json';
    const script =
      this.document.head.querySelector(`script[type="${type}"]`) ?? this.append('script');

    script.setAttribute('type', type);
    script.textContent = JSON.stringify(data);
  }

  private append(tag: string): Element {
    return this.document.head.appendChild(this.document.createElement(tag));
  }
}

// schema.org description of the page: who Viktor is and what can be ordered from him.
function structuredData(language: Language, copy: PageCopy, url: string): object {
  const personId = `${SITE_ORIGIN}/#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: absoluteUrl('/'),
        name: 'Viktor Szőke',
        alternateName: 'Szőke Viktor',
        inLanguage: LANGUAGES.map(({ code }) => code),
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: copy.documentTitle,
        description: copy.metaDescription,
        inLanguage: language,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Viktor Szőke',
        alternateName: 'Szőke Viktor',
        url: absoluteUrl('/'),
        image: absoluteUrl('/assets/portrait.webp'),
        jobTitle: copy.jobTitle,
        address: { '@type': 'PostalAddress', addressLocality: 'Budapest', addressCountry: 'HU' },
        knowsAbout: copy.about.toolbox,
        sameAs: SOCIAL_LINKS.map(({ href }) => href),
      },
      ...copy.websites.services.map((service) => ({
        '@type': 'Service',
        name: service.title,
        description: service.description,
        url: `${url}#websites`,
        provider: { '@id': personId },
      })),
    ],
  };
}
