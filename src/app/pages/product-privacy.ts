import { Component, computed, effect, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCT_DOCS } from '../content/product-docs.generated';
import { Lang, localePath, usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { NotFoundPage } from './not-found';

/** A product's privacy policy, e.g. /products/timepaid/privacy. The Store listing links here. */
@Component({
  selector: 'app-product-privacy',
  imports: [RouterLink, DatePipe, NotFoundPage],
  template: `
    @if (doc(); as d) {
      <article class="article" [attr.lang]="locale">
        <div class="article-top">
          <a [routerLink]="link('/products/' + d.product)" class="back">{{ t.products.backTo }} {{ productName() }}</a>
          @if (otherVersion(); as other) {
            <a [routerLink]="other" class="back" [attr.hreflang]="otherLang">{{ t.products.otherLang }}</a>
          }
        </div>
        <h1>{{ d.title }}</h1>
        <p class="meta">{{ t.products.updated }}: <time [attr.datetime]="d.updated">{{ d.updated | date: 'longDate' : undefined : locale }}</time></p>
        <!-- HTML is generated at build time from our own Markdown files. -->
        <div class="prose" [innerHTML]="d.html"></div>
      </article>
    } @else {
      <app-not-found />
    }
  `,
})
export class ProductPrivacyPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly locale = this.page.locale;
  protected readonly link = this.page.link;
  protected readonly otherLang: Lang = this.page.lang === 'en' ? 'es' : 'en';

  readonly slug = input.required<string>();
  protected readonly doc = computed(() =>
    PRODUCT_DOCS.find((d) => d.product === this.slug() && d.kind === 'privacy' && d.lang === this.page.lang),
  );
  protected readonly productName = computed(() => this.page.c.products.find((p) => p.slug === this.slug())?.name ?? '');
  protected readonly otherVersion = computed(() =>
    PRODUCT_DOCS.some((d) => d.product === this.slug() && d.kind === 'privacy' && d.lang === this.otherLang)
      ? localePath(this.otherLang, `/products/${this.slug()}/privacy`)
      : null,
  );

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const d = this.doc();
      if (!d) return;
      seo.set({
        lang: this.page.lang,
        languages: this.otherVersion() ? ['en', 'es'] : [this.page.lang],
        title: d.title,
        description: d.title,
        path: `/products/${d.product}/privacy`,
      });
    });
  }
}
