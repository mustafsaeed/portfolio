import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PROFILE } from '../content/profile';
import { content } from '../content/content';
import { LANGS, LOCALE, Lang, LangService, localePath } from '../i18n/i18n';

export interface SeoOptions {
  /** Language of the page; defaults to English. */
  lang?: Lang;
  /**
   * Languages this page exists in, for hreflang links and the language switcher.
   * Defaults to both; a blog post without a translation passes just its own language.
   */
  languages?: Lang[];
  title?: string;
  description?: string;
  path: string;
  type?: 'website' | 'article';
  /** Absolute URL or site-relative path of the social sharing image (1200×630). */
  image?: string;
  /** ISO date, for articles. */
  publishedTime?: string;
  /** Keep this page out of search results (e.g. the 404 page). */
  noindex?: boolean;
  /** Structured data (schema.org) for this page. */
  jsonLd?: object | object[];
}

/**
 * Absolute URL of a page. GitHub Pages serves every prerendered page from a folder and
 * redirects /path to /path/, so canonical URLs use the trailing-slash form.
 */
export function pageUrl(path: string): string {
  const p = path === '/' || path.endsWith('/') ? path : `${path}/`;
  return `${PROFILE.siteUrl}${p}`;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly langs = inject(LangService);

  set(opts: SeoOptions): void {
    const lang = opts.lang ?? 'en';
    const profile = content(lang).profile;
    const languages = opts.languages ?? LANGS;
    const fullTitle = opts.title ? `${opts.title} · ${PROFILE.name}` : `${PROFILE.name} · ${profile.title}`;
    const description = opts.description ?? profile.tagline;
    const url = pageUrl(localePath(lang, opts.path));

    // Tell the header which page this is, so the language switcher can link to its twin.
    this.langs.lang.set(lang);
    this.langs.path.set(opts.path);
    const other = LANGS.find((l) => l !== lang)!;
    this.langs.alternate.set(languages.includes(other) && !opts.noindex ? localePath(other, opts.path) : null);
    this.doc.documentElement.lang = LOCALE[lang];
    const image = this.absolute(opts.image ?? profile.ogImage);

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'author', content: PROFILE.name });
    this.meta.updateTag({ name: 'robots', content: opts.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' });

    this.meta.updateTag({ property: 'og:site_name', content: PROFILE.name });
    this.meta.updateTag({ property: 'og:locale', content: LOCALE[lang].replace('-', '_') });
    this.meta.removeTag("property='og:locale:alternate'");
    for (const l of languages.filter((x) => x !== lang)) {
      this.meta.addTag({ property: 'og:locale:alternate', content: LOCALE[l].replace('-', '_') });
    }
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: opts.type ?? 'website' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: fullTitle });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    if (opts.publishedTime) {
      this.meta.updateTag({ property: 'article:published_time', content: opts.publishedTime });
      this.meta.updateTag({ property: 'article:author', content: PROFILE.name });
    } else {
      this.meta.removeTag("property='article:published_time'");
      this.meta.removeTag("property='article:author'");
    }

    this.link('canonical', url);
    this.setAlternates(opts.noindex ? [] : languages, opts.path);
    this.setJsonLd(opts.jsonLd);
  }

  /** schema.org Person describing the site owner, reused across pages. */
  person(lang: Lang = 'en'): object {
    return {
      '@type': 'Person',
      '@id': `${PROFILE.siteUrl}/#person`,
      name: PROFILE.name,
      jobTitle: content(lang).profile.title,
      url: PROFILE.siteUrl,
      image: this.absolute('/apple-touch-icon.png'),
      worksFor: PROFILE.employer ? { '@type': 'Organization', name: PROFILE.employer } : undefined,
      address: { '@type': 'PostalAddress', addressLocality: PROFILE.city, addressCountry: PROFILE.country },
      sameAs: [PROFILE.links.linkedin, PROFILE.links.github].filter(Boolean),
    };
  }

  private absolute(pathOrUrl: string): string {
    return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${PROFILE.siteUrl}${pathOrUrl}`;
  }

  private link(rel: string, href: string): void {
    let el = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!el) {
      el = this.doc.createElement('link');
      el.rel = rel;
      this.doc.head.appendChild(el);
    }
    el.href = href;
  }

  /** <link rel="alternate" hreflang="…"> for each language version, plus x-default (English). */
  private setAlternates(languages: Lang[], path: string): void {
    this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (languages.length < 2) return;
    const add = (hreflang: string, href: string) => {
      const el = this.doc.createElement('link');
      el.rel = 'alternate';
      el.setAttribute('hreflang', hreflang);
      el.href = href;
      this.doc.head.appendChild(el);
    };
    for (const l of languages) add(l, pageUrl(localePath(l, path)));
    add('x-default', pageUrl(localePath('en', path)));
  }

  private setJsonLd(data: object | object[] | undefined): void {
    this.doc.head.querySelector('script#structured-data')?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    const graph = Array.isArray(data) ? data : [data];
    // Escape "<" so post content can never close the script tag early.
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }
}
