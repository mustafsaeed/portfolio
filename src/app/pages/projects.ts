import { Component, inject } from '@angular/core';
import { PROJECTS } from '../content/profile';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-projects',
  template: `
    <header class="page-hero">
      <p class="eyebrow">Selected work</p>
      <h1>Projects</h1>
      <p class="lead">Things I have designed, built and shipped. Most of my work is internal, so these are written as short case studies rather than code links.</p>
    </header>

    <ol class="case-list">
      @for (p of projects; track p.name; let i = $index) {
        <li class="case">
          <aside class="case-meta">
            <span class="case-index">{{ (i + 1).toString().padStart(2, '0') }}</span>
            <dl>
              @if (p.company) { <div><dt>Company</dt><dd>{{ p.company }}</dd></div> }
              @if (p.period) { <div><dt>Period</dt><dd>{{ p.period }}</dd></div> }
              @if (p.role) { <div><dt>Role</dt><dd>{{ p.role }}</dd></div> }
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
              @for (t of p.tech; track t) { <li>{{ t }}</li> }
            </ul>
            @if (p.repoUrl || p.liveUrl) {
              <div class="card-links">
                @if (p.repoUrl) { <a [href]="p.repoUrl" target="_blank" rel="noopener">Code ↗</a> }
                @if (p.liveUrl) { <a [href]="p.liveUrl" target="_blank" rel="noopener">Live ↗</a> }
              </div>
            }
          </div>
        </li>
      }
    </ol>
  `,
})
export class ProjectsPage {
  protected readonly projects = PROJECTS;
  constructor() {
    inject(SeoService).set({ title: 'Projects', path: '/projects', description: 'Projects by Mustafa Saeed: internal build distribution and playtesting platforms, insurance systems, and more.' });
  }
}
