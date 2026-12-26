import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { StoreBadge } from '../shared/store-badge';

@Component({
  selector: 'app-products',
  imports: [RouterLink, StoreBadge],
  template: `
    <header class="page-hero">
      <p class="eyebrow">{{ t.products.eyebrow }}</p>
      <h1>{{ t.products.title }}</h1>
      <p class="lead">{{ t.products.lead }}</p>
    </header>

    <ul class="product-list">
      @for (p of c.products; track p.slug) {
        <li class="product-row">
          <img class="product-icon" [src]="p.icon" alt="" width="96" height="96" />

          <div class="product-body">
            <h2><a [routerLink]="link('/products/' + p.slug)">{{ p.name }}</a></h2>
            <p class="product-tagline">{{ p.tagline }}</p>
            <p class="muted">{{ p.summary }}</p>
            <div class="card-links">
              <a [routerLink]="link('/products/' + p.slug)" [attr.aria-label]="t.products.details + ' ' + p.name">{{ t.products.details }}</a>
              <a [routerLink]="link('/products/' + p.slug + '/privacy')">{{ t.products.privacy }}</a>
            </div>
          </div>

          <dl class="product-facts">
            <div><dt>{{ t.products.oneTime }}</dt><dd>{{ p.price }}</dd></div>
            <div><dt>{{ t.products.platform }}</dt><dd>{{ p.platform }}</dd></div>
            <div>
              <dt>{{ p.storeName }}</dt>
              <dd>
                @if (p.status === 'available' && p.storeUrl) {
                  <app-store-badge [url]="p.storeUrl" [small]="true" />
                } @else {
                  <span class="status-pill">{{ t.products.soon }}</span>
                }
              </dd>
            </div>
          </dl>
        </li>
      }
    </ul>
  `,
})
export class ProductsPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly c = this.page.c;
  protected readonly link = this.page.link;

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.products.title, path: '/products', description: this.t.products.seo });
  }
}
