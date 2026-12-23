import { Component, DOCUMENT, afterNextRender, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PROFILE, SHOW_BLOG } from './content/profile';
import { LangService, localePath } from './i18n/i18n';
import { UiText } from './i18n/ui';
import { ThemeService } from './shared/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    @let t = i18n.t();
    <a class="skip-link" href="#main">{{ t.skip }}</a>
    <header class="site-header" (keydown.escape)="menuOpen.set(false)">
      <nav class="container nav" [attr.aria-label]="t.nav.home">
        <a [routerLink]="i18n.link('/')" class="brand">{{ profile.name }}</a>
        <div class="nav-actions">
          <ul id="site-menu" class="nav-links" [class.open]="menuOpen()">
            @for (item of nav(); track item.path) {
              <li>
                <a [routerLink]="item.link" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: item.path === '/' }"
                   [class.nav-cta]="item.path === '/work-with-me'">
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
          @if (i18n.alternate(); as alt) {
            <a class="icon-btn lang-btn" [routerLink]="alt" [attr.hreflang]="i18n.lang() === 'en' ? 'es' : 'en'"
               [attr.aria-label]="t.nav.otherLangLabel" [title]="t.nav.otherLang">{{ t.nav.otherLangShort }}</a>
          }
          <button class="icon-btn" type="button" (click)="theme.toggle()" [attr.aria-label]="theme.theme() === 'dark' ? t.nav.toLight : t.nav.toDark">
            {{ theme.theme() === 'dark' ? '☀' : '☾' }}
          </button>
          <button class="icon-btn menu-btn" type="button" aria-controls="site-menu"
                  [attr.aria-expanded]="menuOpen()" [attr.aria-label]="menuOpen() ? t.nav.closeMenu : t.nav.openMenu"
                  (click)="menuOpen.set(!menuOpen())">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              @if (menuOpen()) {
                <path d="M6 6l12 12M18 6L6 18" />
              } @else {
                <path d="M4 7h16M4 12h16M4 17h16" />
              }
            </svg>
          </button>
        </div>
      </nav>
    </header>
    <main id="main" class="container">
      <router-outlet />
    </main>
    <footer class="site-footer container">
      <span>© {{ year }} {{ profile.name }}</span>
      <span class="footer-links">
        @if (profile.links.github) { <a [href]="profile.links.github" rel="noopener" target="_blank">GitHub</a> }
        <a [href]="profile.links.linkedin" rel="noopener" target="_blank">LinkedIn</a>
        <a [href]="'mailto:' + profile.email">Email</a>
      </span>
    </footer>
  `,
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(LangService);
  private readonly doc = inject(DOCUMENT);
  /** Mobile menu state; the menu button only shows on small screens. */
  protected readonly menuOpen = signal(false);

  constructor() {
    // Close the mobile menu whenever a page is chosen.
    inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.menuOpen.set(false));

    // Cloudflare Web Analytics: cookie-free visitor stats. Runs only in the browser
    // (never during prerendering) and only when a site token is configured.
    afterNextRender(() => {
      const token = PROFILE.cloudflareAnalyticsToken;
      if (!token || this.doc.querySelector('script[data-cf-beacon]')) return;
      const s = this.doc.createElement('script');
      s.type = 'module';
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', JSON.stringify({ token, spa: true }));
      this.doc.body.appendChild(s);
    });
  }

  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();

  private static readonly items: { path: string; key: keyof UiText['nav'] }[] = [
    { path: '/', key: 'home' },
    { path: '/projects', key: 'projects' },
    { path: '/products', key: 'products' },
    ...(SHOW_BLOG ? [{ path: '/blog', key: 'blog' as const }] : []),
    { path: '/resume', key: 'resume' },
    { path: '/certifications', key: 'certifications' },
    { path: '/contact', key: 'contact' },
    { path: '/work-with-me', key: 'workWithMe' },
  ];

  protected readonly nav = computed(() => {
    const lang = this.i18n.lang();
    const t = this.i18n.t();
    return App.items.map((i) => ({ path: i.path, label: t.nav[i.key], link: localePath(lang, i.path) }));
  });
}
