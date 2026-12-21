import { Component, inject } from '@angular/core';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '../content/profile';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-resume',
  template: `
    <div class="resume">
      <header class="resume-head">
        <div>
          <h1>{{ profile.name }}</h1>
          <p class="lead">{{ profile.title }} · {{ profile.location }}</p>
          <p class="muted">{{ profile.email }} · {{ profile.siteUrl.replace('https://', '') }}</p>
        </div>
        <div class="actions no-print">
          <a class="btn primary" [href]="profile.resumePdf" download>Download PDF</a>
          <button class="btn" type="button" (click)="print()">Print</button>
        </div>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{{ profile.about[0] }}</p>
      </section>

      <section>
        <h2>Experience</h2>
        @for (job of experience; track job.company + job.start) {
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
        <h2>Skills</h2>
        <dl class="skill-table">
          @for (s of skills; track s.group) {
            <dt>{{ s.group }}</dt>
            <dd>{{ s.items.join(', ') }}</dd>
          }
        </dl>
      </section>

      <section>
        <h2>Education</h2>
        @for (e of education; track e.degree) {
          <p><strong>{{ e.degree }}</strong>, {{ e.school }} ({{ e.year }})</p>
        }
      </section>

      @if (certifications.length) {
        <section>
          <h2>Certifications</h2>
          <ul>
            @for (c of certifications; track c.name) { <li>{{ c.name }}@if (c.code) { ({{ c.code }}) }, {{ c.issuer }}, {{ c.issued }}</li> }
          </ul>
        </section>
      }
    </div>
  `,
})
export class ResumePage {
  protected readonly profile = PROFILE;
  protected readonly experience = EXPERIENCE;
  protected readonly skills = SKILLS;
  protected readonly education = EDUCATION;
  protected readonly certifications = CERTIFICATIONS;

  constructor() {
    inject(SeoService).set({ title: 'Resume', path: '/resume', description: `Resume of ${PROFILE.name}, ${PROFILE.title}.` });
  }

  protected print(): void {
    window.print();
  }
}
