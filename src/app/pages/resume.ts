import { Component, inject } from '@angular/core';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-resume',
  template: `
    <div class="resume">
      <header class="resume-head">
        <div>
          <h1>{{ c.profile.name }}</h1>
          <p class="lead">{{ c.profile.title }} · {{ c.profile.location }}</p>
          <p class="muted">{{ c.profile.email }} · {{ c.profile.siteUrl.replace('https://', '') }}</p>
        </div>
        <div class="actions no-print">
          <a class="btn primary" [href]="c.profile.resumePdf" download>{{ t.resume.download }}</a>
          <button class="btn" type="button" (click)="print()">{{ t.resume.print }}</button>
        </div>
      </header>

      <section>
        <h2>{{ t.resume.summary }}</h2>
        <p>{{ c.profile.about[0] }}</p>
      </section>

      <section>
        <h2>{{ t.resume.experience }}</h2>
        @for (job of c.experience; track job.company + job.start) {
          <div class="job">
            <div class="job-head">
              <h3>{{ job.role }} · {{ job.company }}</h3>
              <span class="muted">{{ job.start }} – {{ job.end }}@if (job.location) { · {{ job.location }} }</span>
            </div>
            @if (job.summary) { <p>{{ job.summary }}</p> }
            <ul>
              @for (h of job.highlights; track $index) { <li>{{ h }}</li> }
            </ul>
          </div>
        }
      </section>

      <section>
        <h2>{{ t.resume.skills }}</h2>
        <dl class="skill-table">
          @for (s of c.skills; track s.group) {
            <dt>{{ s.group }}</dt>
            <dd>{{ s.items.join(', ') }}</dd>
          }
        </dl>
      </section>

      <section>
        <h2>{{ t.resume.education }}</h2>
        @for (e of c.education; track e.degree) {
          <p><strong>{{ e.degree }}</strong>, {{ e.school }} ({{ e.year }})</p>
        }
      </section>

      @if (c.certifications.length) {
        <section>
          <h2>{{ t.resume.certifications }}</h2>
          <ul>
            @for (cert of c.certifications; track cert.name) {
              <li>{{ cert.name }}@if (cert.code) { ({{ cert.code }}) }, {{ cert.issuer }}, {{ cert.issued }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class ResumePage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly c = this.page.c;

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.resume.title, path: '/resume', description: this.t.resume.seo });
  }

  protected print(): void {
    window.print();
  }
}
