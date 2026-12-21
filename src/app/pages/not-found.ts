import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <p class="eyebrow">404</p>
      <h1>{{ t.notFound.title }}</h1>
      <p class="lead">{{ t.notFound.lead }}</p>
      <a class="btn primary" [routerLink]="link('/')">{{ t.notFound.home }}</a>
    </section>
  `,
})
export class NotFoundPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly link = this.page.link;

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.notFound.title, path: '/404', noindex: true });
  }
}
