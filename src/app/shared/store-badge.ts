import { Component, input } from '@angular/core';
import { usePage } from '../i18n/i18n';

/**
 * Microsoft's official "Download from the Microsoft Store" badge, linking to a Store listing.
 * The images are Microsoft's, saved in public/assets/badges (en-us and es): the white badge shows
 * on the dark theme, the black one on the light theme (see .store-badge in styles.scss).
 */
@Component({
  selector: 'app-store-badge',
  template: `
    <a class="store-badge" [class.small]="small()" [href]="url() + '?referrer=appbadge&mode=direct'" target="_blank" rel="noopener">
      <img class="badge-on-dark" [src]="src('light')" [alt]="alt" width="161" height="44" />
      <img class="badge-on-light" [src]="src('dark')" [alt]="alt" width="161" height="44" />
    </a>
  `,
})
export class StoreBadge {
  private readonly lang = usePage().lang;

  /** The Store listing, e.g. https://apps.microsoft.com/detail/9NSXKK4JMT93. */
  readonly url = input.required<string>();
  /** A smaller badge, for lists. */
  readonly small = input(false);

  /** The badge's own words, for screen readers. */
  protected readonly alt = this.lang === 'es' ? 'Descargar desde Microsoft Store' : 'Download from the Microsoft Store';

  protected src(theme: 'light' | 'dark'): string {
    return `/assets/badges/ms-store-${this.lang === 'es' ? 'es' : 'en-us'}-${theme}.svg`;
  }
}
