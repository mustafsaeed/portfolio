import { Component, inject } from '@angular/core';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-certifications',
  template: `
    <header class="cert-hero">
      <p class="eyebrow">{{ t.certs.eyebrow }}</p>
      <h1>{{ t.certs.title }}</h1>
      <p class="lead">{{ t.certs.lead }}</p>
      @if (certifications.length > 1) {
        <dl class="cert-stats">
          <div><dt>{{ t.certs.count }}</dt><dd>{{ certifications.length }}</dd></div>
          <div><dt>{{ t.certs.issuers }}</dt><dd>{{ issuers }}</dd></div>
          <div><dt>{{ t.certs.recent }}</dt><dd>{{ certifications[0]?.issued }}</dd></div>
        </dl>
      }
    </header>

    <ol class="cert-list">
      @for (cert of certifications; track cert.name) {
        <li class="credential">
          <div class="seal" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" class="seal-ring" />
              <circle cx="50" cy="50" r="38" class="seal-inner" />
            </svg>
            <span class="seal-code">{{ cert.code ?? cert.issuer.slice(0, 2) }}</span>
          </div>

          <div class="credential-body">
            <p class="credential-issuer">{{ cert.issuer }}</p>
            <h2>{{ cert.name }}</h2>
            @if (cert.description) { <p class="credential-desc">{{ cert.description }}</p> }
            @if (cert.skills?.length) {
              <ul class="tags">
                @for (s of cert.skills; track s) { <li>{{ s }}</li> }
              </ul>
            }
          </div>

          <div class="credential-side">
            <p class="credential-date">
              <span>{{ t.certs.earned }}</span>
              <time [attr.datetime]="cert.issuedIso">{{ cert.issued }}</time>
            </p>
            @if (cert.code) {
              <p class="credential-date"><span>{{ t.certs.exam }}</span>{{ cert.code }}</p>
            }
            @if (cert.credentialUrl) {
              <a class="btn primary" [href]="cert.credentialUrl" target="_blank" rel="noopener">{{ t.certs.verify }}</a>
            }
          </div>
        </li>
      }
    </ol>
  `,
})
export class CertificationsPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly certifications = [...this.page.c.certifications].sort((a, b) => b.issuedIso.localeCompare(a.issuedIso));
  protected readonly issuers = new Set(this.certifications.map((c) => c.issuer)).size;

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      lang: this.page.lang,
      title: this.t.certs.title,
      path: '/certifications',
      description: `${this.t.certs.seo} ${this.certifications.map((c) => c.name).join(', ')}.`,
      jsonLd: {
        ...seo.person(this.page.lang),
        hasCredential: this.certifications.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.name,
          credentialCategory: 'certification',
          dateCreated: c.issuedIso,
          recognizedBy: { '@type': 'Organization', name: c.issuer },
          ...(c.credentialUrl ? { url: c.credentialUrl } : {}),
        })),
      },
    });
  }
}
