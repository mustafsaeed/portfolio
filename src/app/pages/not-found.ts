import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <p class="eyebrow">404</p>
      <h1>Page not found</h1>
      <p class="lead">That page doesn't exist or has moved.</p>
      <a class="btn primary" routerLink="/">Back home</a>
    </section>
  `,
})
export class NotFoundPage {
  constructor() {
    inject(SeoService).set({ title: 'Page not found', path: '/404', noindex: true });
  }
}
