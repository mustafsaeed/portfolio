import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../content/profile';
import { usePage } from '../i18n/i18n';
import { SeoService, pageUrl } from '../shared/seo.service';
import { localePath } from '../i18n/i18n';

@Component({
  selector: 'app-work-with-me',
  imports: [RouterLink],
  template: `
    <header class="page-hero work-hero">
      <p class="eyebrow">{{ t.work.eyebrow }}</p>
      <h1>{{ t.work.title }}</h1>
      <p class="lead">{{ t.work.lead }}</p>
      <p class="availability"><span class="dot" aria-hidden="true"></span>{{ t.work.available }}</p>
      <div class="actions">
        <a class="btn primary" [routerLink]="link('/contact')">{{ t.work.cta }}</a>
      </div>
    </header>

    <section class="services">
      @for (s of c.services; track s.id; let i = $index, last = $last) {
        <!-- A lone last card spans the full width so the grid has no gap. -->
        <article class="service" [class.service-wide]="last && c.services.length % 2 === 1">
          <span class="service-index">{{ (i + 1).toString().padStart(2, '0') }}@if (s.isNew) { <span class="badge-new">{{ t.work.newLabel }}</span> }</span>
          <h2>{{ s.name }}</h2>
          <p class="service-summary">{{ s.summary }}</p>
          <h3>{{ t.work.includes }}</h3>
          <ul class="checklist">
            @for (item of s.includes; track item) { <li>{{ item }}</li> }
          </ul>
          <p class="service-fit"><strong>{{ t.work.goodFor }}:</strong> {{ s.goodFor }}</p>
          <ul class="tags">
            @for (tg of s.tech; track tg) { <li>{{ tg }}</li> }
          </ul>
        </article>
      }
    </section>

    <section>
      <h2>{{ t.work.howTitle }}</h2>
      <ol class="steps">
        @for (step of t.work.steps; track step.title; let i = $index) {
          <li>
            <span class="step-num">{{ i + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </section>

    <section class="why">
      <h2>{{ t.work.whyTitle }}</h2>
      <ul class="checklist">
        @for (w of t.work.why; track w) { <li>{{ w }}</li> }
      </ul>
    </section>

    <section class="cta-band">
      <h2>{{ t.work.ctaTitle }}</h2>
      <p>{{ t.work.ctaText }}</p>
      <a class="btn primary" [routerLink]="link('/contact')">{{ t.work.cta }}</a>
    </section>
  `,
})
export class WorkWithMePage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly c = this.page.c;
  protected readonly link = this.page.link;

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      lang: this.page.lang,
      title: this.t.work.title,
      path: '/work-with-me',
      description: this.t.work.seo,
      jsonLd: {
        '@type': 'ProfessionalService',
        name: `${PROFILE.name} · ${this.t.work.title}`,
        url: pageUrl(localePath(this.page.lang, '/work-with-me')),
        areaServed: 'Worldwide',
        provider: seo.person(this.page.lang),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: this.t.work.title,
          itemListElement: this.c.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.summary },
          })),
        },
      },
    });
  }
}
