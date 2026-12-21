import { Component, computed, effect, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../content/posts.generated';
import { SeoService, pageUrl } from '../shared/seo.service';
import { PROFILE } from '../content/profile';
import { Lang, LOCALE, localePath, usePage } from '../i18n/i18n';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-blog-post',
  imports: [RouterLink, DatePipe, NotFoundPage],
  template: `
    @if (post(); as p) {
      <article class="article" [attr.lang]="locale">
        <div class="article-top">
          <a [routerLink]="link('/blog')" class="back">{{ t.blog.back }}</a>
          @if (otherVersion(); as other) {
            <a [routerLink]="other" class="back" [attr.hreflang]="otherLang">{{ t.blog.otherLang }}</a>
          }
        </div>
        <h1>{{ p.title }}</h1>
        <p class="meta">
          <time [attr.datetime]="p.date">{{ p.date | date: 'longDate' : undefined : locale }}</time> · {{ p.readingMinutes }} {{ t.blog.minRead }}
        </p>
        <ul class="tags">
          @for (tg of p.tags; track tg) { <li>#{{ tg }}</li> }
        </ul>
        <!-- HTML is generated at build time from our own Markdown files. -->
        <div class="prose" [innerHTML]="p.html"></div>
      </article>
    } @else {
      <app-not-found />
    }
  `,
})
export class BlogPostPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly locale = this.page.locale;
  protected readonly link = this.page.link;
  protected readonly otherLang: Lang = this.page.lang === 'en' ? 'es' : 'en';

  readonly slug = input.required<string>();
  protected readonly post = computed(() => POSTS.find((p) => p.slug === this.slug() && p.lang === this.page.lang));
  /** Path of this post in the other language, if it has been translated. */
  protected readonly otherVersion = computed(() =>
    POSTS.some((p) => p.slug === this.slug() && p.lang === this.otherLang) ? localePath(this.otherLang, `/blog/${this.slug()}`) : null,
  );

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.post();
      if (!p) return;
      const lang = this.page.lang;
      const url = pageUrl(localePath(lang, `/blog/${p.slug}`));
      seo.set({
        lang,
        languages: this.otherVersion() ? ['en', 'es'] : [lang],
        title: p.title,
        description: p.summary,
        path: `/blog/${p.slug}`,
        type: 'article',
        image: p.image,
        publishedTime: p.date,
        jsonLd: {
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.summary,
          inLanguage: LOCALE[lang],
          datePublished: p.date,
          dateModified: p.date,
          url,
          mainEntityOfPage: url,
          image: `${PROFILE.siteUrl}${p.image ?? PROFILE.ogImage}`,
          keywords: p.tags.join(', '),
          author: { '@type': 'Person', name: PROFILE.name, url: PROFILE.siteUrl },
          publisher: { '@type': 'Person', name: PROFILE.name, url: PROFILE.siteUrl },
        },
      });
    });
  }
}
