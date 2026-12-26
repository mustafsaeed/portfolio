import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../content/profile';
import { LOCALE, localePath, usePage } from '../i18n/i18n';
import { SeoService, pageUrl } from '../shared/seo.service';
import { StoreBadge } from '../shared/store-badge';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-product',
  imports: [RouterLink, NotFoundPage, StoreBadge],
  template: `
    @if (product(); as p) {
      <a [routerLink]="link('/products')" class="back">{{ t.products.back }}</a>

      <header class="product-hero">
        <img class="product-icon large" [src]="p.icon" alt="" width="120" height="120" />
        <div>
          <h1>{{ p.name }}</h1>
          <p class="lead">{{ p.tagline }}</p>
          <p class="product-price"><strong>{{ p.price }}</strong> <span>{{ p.priceNote }}</span></p>
          <div class="actions">
            @if (p.status === 'available' && p.storeUrl) {
              <app-store-badge [url]="p.storeUrl" />
            } @else {
              <span class="availability"><span class="dot soon" aria-hidden="true"></span>{{ t.products.onStore }} {{ p.storeName }}</span>
            }
            @if (p.post) {
              <a class="btn" [routerLink]="link('/blog/' + p.post)">{{ t.products.story }}</a>
            }
            <a class="btn" [routerLink]="link('/products/' + p.slug + '/privacy')">{{ t.products.privacy }}</a>
          </div>
        </div>
      </header>

      <section class="product-intro">
        @for (para of p.description; track para) { <p>{{ para }}</p> }
      </section>

      <section>
        <h2>{{ t.products.screenshots }}</h2>
        <ul class="shots">
          @for (s of p.screenshots; track s.src; let first = $first) {
            <li>
              <a [href]="s.src" target="_blank" rel="noopener">
                <img [src]="s.src" [alt]="s.alt" width="1920" height="1080" [attr.loading]="first ? null : 'lazy'" decoding="async" />
              </a>
            </li>
          }
        </ul>
        @if (p.credits; as credits) {
          <details class="photo-credits">
            <summary>{{ t.products.credits }}</summary>
            <p class="muted">{{ t.products.creditsNote }}</p>
            <ul>
              @for (c of credits; track c.url) {
                <li><a [href]="c.url" target="_blank" rel="noopener">{{ c.title }}</a>, {{ c.authors }}, <a [href]="c.licenceUrl" target="_blank" rel="noopener">{{ c.licence }}</a></li>
              }
            </ul>
          </details>
        }
      </section>

      <section>
        <h2>{{ t.products.features }}</h2>
        <ul class="features">
          @for (f of p.features; track f.title; let i = $index) {
            <li>
              <span class="step-num">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <h3>{{ f.title }}</h3>
              <p>{{ f.text }}</p>
            </li>
          }
        </ul>
      </section>

      <section class="product-columns">
        <div>
          <h2>{{ t.products.requirements }}</h2>
          <ul class="checklist">
            @for (r of p.requirements; track r) { <li>{{ r }}</li> }
          </ul>
          <ul class="tags" [attr.aria-label]="t.products.builtWith">
            @for (tg of p.tech; track tg) { <li>{{ tg }}</li> }
          </ul>
        </div>
        <div>
          <h2>{{ t.products.privacyTitle }}</h2>
          <p class="muted">{{ p.privacy }}</p>
          <a [routerLink]="link('/products/' + p.slug + '/privacy')">{{ t.products.privacy }} →</a>
        </div>
      </section>

      <section class="cta-band">
        <h2>{{ t.products.support }}</h2>
        <p>{{ t.products.supportText }}</p>
        <a class="btn primary" [href]="'mailto:' + p.supportEmail">{{ p.supportEmail }}</a>
      </section>
    } @else {
      <app-not-found />
    }
  `,
})
export class ProductPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly link = this.page.link;

  readonly slug = input.required<string>();
  protected readonly product = computed(() => this.page.c.products.find((p) => p.slug === this.slug()));

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.product();
      if (!p) return;
      const lang = this.page.lang;
      seo.set({
        lang,
        title: p.name,
        description: p.summary,
        path: `/products/${p.slug}`,
        jsonLd: {
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.summary,
          inLanguage: LOCALE[lang],
          url: pageUrl(localePath(lang, `/products/${p.slug}`)),
          image: `${PROFILE.siteUrl}${p.icon}`,
          screenshot: p.screenshots.map((s) => `${PROFILE.siteUrl}${s.src}`),
          operatingSystem: 'Windows 10, Windows 11',
          applicationCategory: p.category ?? 'BusinessApplication',
          offers: { '@type': 'Offer', price: p.offer.amount, priceCurrency: p.offer.currency },
          author: { '@type': 'Person', name: PROFILE.name, url: PROFILE.siteUrl },
        },
      });
    });
  }
}
