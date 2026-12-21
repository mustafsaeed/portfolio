import { Component, inject } from '@angular/core';
import { CERTIFICATIONS, PROFILE } from '../content/profile';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-certifications',
  template: `
    <header class="cert-hero">
      <p class="eyebrow">Credentials</p>
      <h1>Certifications</h1>
      <p class="lead">Industry certifications that back up my day-to-day work with cloud platforms and software engineering.</p>
      @if (certifications.length > 1) {
        <dl class="cert-stats">
          <div><dt>Certifications</dt><dd>{{ certifications.length }}</dd></div>
          <div><dt>Issuers</dt><dd>{{ issuers }}</dd></div>
          <div><dt>Most recent</dt><dd>{{ certifications[0]?.issued }}</dd></div>
        </dl>
      }
    </header>

    <ol class="cert-list">
      @for (c of certifications; track c.name) {
        <li class="credential">
          <div class="seal" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" class="seal-ring" />
              <circle cx="50" cy="50" r="38" class="seal-inner" />
            </svg>
            <span class="seal-code">{{ c.code ?? c.issuer.slice(0, 2) }}</span>
          </div>

          <div class="credential-body">
            <p class="credential-issuer">{{ c.issuer }}</p>
            <h2>{{ c.name }}</h2>
            @if (c.description) { <p class="credential-desc">{{ c.description }}</p> }
            @if (c.skills?.length) {
              <ul class="tags">
                @for (s of c.skills; track s) { <li>{{ s }}</li> }
              </ul>
            }
          </div>

          <div class="credential-side">
            <p class="credential-date">
              <span>Earned</span>
              <time [attr.datetime]="c.issuedIso">{{ c.issued }}</time>
            </p>
            @if (c.code) {
              <p class="credential-date"><span>Exam</span>{{ c.code }}</p>
            }
            @if (c.credentialUrl) {
              <a class="btn primary" [href]="c.credentialUrl" target="_blank" rel="noopener">Verify ↗</a>
            }
          </div>
        </li>
      }
    </ol>
  `,
})
export class CertificationsPage {
  protected readonly certifications = [...CERTIFICATIONS].sort((a, b) => b.issuedIso.localeCompare(a.issuedIso));
  protected readonly issuers = new Set(CERTIFICATIONS.map((c) => c.issuer)).size;

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      title: 'Certifications',
      path: '/certifications',
      description: `Professional certifications held by ${PROFILE.name}, including ${CERTIFICATIONS.map((c) => c.name.replace(/^Microsoft Certified: /, 'Microsoft ')).join(', ')}.`,
      jsonLd: {
        ...seo.person(),
        hasCredential: CERTIFICATIONS.map((c) => ({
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
