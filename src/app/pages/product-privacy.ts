import { Component, computed, effect, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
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
      <article class="article" [attr.lang]="arabic ? 'ar' : locale" [attr.dir]="arabic ? 'rtl' : null">
        <div class="article-top">
          <a [routerLink]="link('/products/' + d.product)" class="back">@if (arabic) { → العودة إلى {{ productName() }} } @else { {{ t.products.backTo }} {{ productName() }} }</a>
          <span class="doc-langs">
          @if (otherVersion(); as other) {
            <a [routerLink]="other" class="back" [attr.hreflang]="otherLang">{{ arabic ? 'English' : t.products.otherLang }}</a>
          }
          @if (hasArabic()) {
            <a [routerLink]="'/products/' + d.product + '/privacy/ar'" class="back" hreflang="ar" lang="ar">اقرأ بالعربية</a>
          }
          </span>
        </div>
        <h1>{{ d.title }}</h1>
        <p class="meta">{{ arabic ? 'آخر تحديث' : t.products.updated }}: <time [attr.datetime]="d.updated">{{ arabic ? arabicDate(d.updated) : (d.updated | date: 'longDate' : undefined : locale) }}</time></p>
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
  /** The Arabic policy sits inside the English site, because only this page is in Arabic. */
  protected readonly arabic = inject(ActivatedRoute).snapshot.data['docLang'] === 'ar';
  protected readonly otherLang: Lang = this.arabic || this.page.lang === 'es' ? 'en' : 'es';

  readonly slug = input.required<string>();
  protected readonly doc = computed(() =>
    PRODUCT_DOCS.find((d) => d.product === this.slug() && d.kind === 'privacy' && d.lang === (this.arabic ? 'ar' : this.page.lang)),
  );
  protected readonly hasArabic = computed(() => !this.arabic && PRODUCT_DOCS.some((d) => d.product === this.slug() && d.lang === 'ar'));
  protected readonly productName = computed(() => this.page.c.products.find((p) => p.slug === this.slug())?.name ?? '');
  protected readonly otherVersion = computed(() =>
    PRODUCT_DOCS.some((d) => d.product === this.slug() && d.kind === 'privacy' && d.lang === this.otherLang)
      ? localePath(this.otherLang, `/products/${this.slug()}/privacy`)
      : null,
  );

  protected arabicDate(iso: string): string {
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  }

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const d = this.doc();
      if (!d) return;
      seo.set({
        lang: this.page.lang,
        languages: !this.arabic && this.otherVersion() ? ['en', 'es'] : [this.page.lang],
        title: d.title,
        description: d.title,
        path: `/products/${d.product}/privacy${this.arabic ? '/ar' : ''}`,
      });
    });
  }
}
