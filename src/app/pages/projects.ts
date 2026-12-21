import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  template: `
    <header class="page-hero">
      <p class="eyebrow">{{ t.projects.eyebrow }}</p>
      <h1>{{ t.projects.title }}</h1>
      <p class="lead">{{ t.projects.lead }}</p>
    </header>

    <ol class="case-list">
      @for (p of c.projects; track p.name; let i = $index) {
        <li class="case">
          <aside class="case-meta">
            <span class="case-index">{{ (i + 1).toString().padStart(2, '0') }}</span>
            <dl>
              @if (p.company) { <div><dt>{{ t.projects.company }}</dt><dd>{{ p.company }}</dd></div> }
              @if (p.period) { <div><dt>{{ t.projects.period }}</dt><dd>{{ p.period }}</dd></div> }
              @if (p.role) { <div><dt>{{ t.projects.role }}</dt><dd>{{ p.role }}</dd></div> }
            </dl>
          </aside>

          <div class="case-body">
            <h2>{{ p.name }}</h2>
            <p class="case-summary">{{ p.summary }}</p>
            @if (p.highlight) {
              <p class="case-highlight">
                <strong>{{ p.highlight.value }}</strong>
                <span>{{ p.highlight.label }}</span>
              </p>
            }
            <p class="case-desc">{{ p.description }}</p>
            <ul class="tags">
              @for (tag of p.tech; track tag) { <li>{{ tag }}</li> }
            </ul>
            @if (p.writeUp || p.repoUrl || p.liveUrl) {
              <div class="card-links">
                @if (p.writeUp) { <a [routerLink]="link(p.writeUp)">{{ t.projects.readWriteUp }}</a> }
                @if (p.repoUrl) { <a [href]="p.repoUrl" target="_blank" rel="noopener">{{ t.projects.code }}</a> }
                @if (p.liveUrl) { <a [href]="p.liveUrl" target="_blank" rel="noopener">{{ t.projects.live }}</a> }
              </div>
            }
          </div>
        </li>
      }
    </ol>
  `,
})
export class ProjectsPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly c = this.page.c;
  protected readonly link = this.page.link;

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.projects.title, path: '/projects', description: this.t.projects.seo });
  }
}
