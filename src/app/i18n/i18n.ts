import { Injectable, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UI, UiText } from './ui';
import { Content, content } from '../content/content';

export type Lang = 'en' | 'es';
export const LANGS: Lang[] = ['en', 'es'];

/** BCP 47 locale for dates and the <html lang> attribute. */
export const LOCALE: Record<Lang, string> = { en: 'en-US', es: 'es-ES' };

/** English pages live at the root, Spanish pages under /es: ('es', '/projects') → '/es/projects'. */
export function localePath(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  return path === '/' ? '/es' : `/es${path}`;
}

/** Shared state for the current page's language and path, read by the header. */
@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>('en');
  /** Language-neutral path of the current page, e.g. '/projects'. */
  readonly path = signal('/');
  readonly t = computed(() => UI[this.lang()]);
  /** Path of the current page in the other language, or null if it doesn't exist there. */
  readonly alternate = signal<string | null>(null);

  link(path: string): string {
    return localePath(this.lang(), path);
  }
}

export interface Page {
  lang: Lang;
  locale: string;
  t: UiText;
  c: Content;
  link: (path: string) => string;
}

/**
 * Call from a page component's field initializers or constructor.
 * Reads the language from the route (set in app.routes.ts) and shares it with the header.
 */
export function usePage(): Page {
  const lang: Lang = inject(ActivatedRoute, { optional: true })?.snapshot.data['lang'] ?? 'en';
  inject(LangService).lang.set(lang);
  return { lang, locale: LOCALE[lang], t: UI[lang], c: content(lang), link: (p) => localePath(lang, p) };
}
