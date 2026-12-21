import { Component, DOCUMENT, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PROFILE, SHOW_BLOG } from './content/profile';
import { ThemeService } from './shared/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <nav class="container nav" aria-label="Main">
        <a routerLink="/" class="brand">{{ profile.name }}</a>
        <ul>
          @for (item of nav; track item.path) {
            <li>
              <a [routerLink]="item.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: item.path === '/' }">
                {{ item.label }}
              </a>
            </li>
          }
          <li>
            <button class="icon-btn" type="button" (click)="theme.toggle()" [attr.aria-label]="'Switch to ' + (theme.theme() === 'dark' ? 'light' : 'dark') + ' theme'">
              {{ theme.theme() === 'dark' ? '☀' : '☾' }}
            </button>
          </li>
        </ul>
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
  private readonly doc = inject(DOCUMENT);

  constructor() {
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
  protected readonly nav = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    ...(SHOW_BLOG ? [{ path: '/blog', label: 'Blog' }] : []),
    { path: '/resume', label: 'Resume' },
    { path: '/certifications', label: 'Certifications' },
    { path: '/contact', label: 'Contact' },
  ];
}
