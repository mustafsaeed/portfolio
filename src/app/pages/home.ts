import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../content/profile';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { ProjectCard } from '../shared/project-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCard],
  template: `
    <section class="hero">
      <p class="eyebrow">{{ c.profile.title }}</p>
      <h1>{{ t.home.hi }} {{ c.profile.name }}.</h1>
      <p class="lead">{{ c.profile.tagline }}</p>
      <div class="actions">
        <a class="btn primary" [routerLink]="link('/projects')">{{ t.home.viewProjects }}</a>
        <a class="btn" [routerLink]="link('/contact')">{{ t.home.getInTouch }}</a>
      </div>
    </section>

    <section>
      <h2>{{ t.home.about }}</h2>
      @for (p of c.profile.about; track $index) {
        <p>{{ p }}</p>
      }
      <div class="skills">
        @for (s of c.skills; track s.group) {
          <div>
            <h3>{{ s.group }}</h3>
            <ul class="tags">
              @for (i of s.items; track i) { <li>{{ i }}</li> }
            </ul>
          </div>
        }
      </div>
    </section>

    <section>
      <div class="section-head">
        <h2>{{ t.home.featured }}</h2>
        <a [routerLink]="link('/projects')">{{ t.home.allProjects }}</a>
      </div>
      <div class="grid">
        @for (p of featured; track p.name) { <app-project-card [project]="p" /> }
      </div>
    </section>
  `,
})
export class HomePage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly c = this.page.c;
  protected readonly link = this.page.link;
  protected readonly featured = this.c.projects.filter((p) => p.featured);

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      lang: this.page.lang,
      path: '/',
      jsonLd: [
        seo.person(this.page.lang),
        {
          '@type': 'WebSite',
          '@id': `${PROFILE.siteUrl}/#website`,
          name: PROFILE.name,
          url: PROFILE.siteUrl,
          inLanguage: ['en', 'es'],
          publisher: { '@id': `${PROFILE.siteUrl}/#person` },
        },
      ],
    });
  }
}
