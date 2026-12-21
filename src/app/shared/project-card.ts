import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../content/profile';
import { LangService } from '../i18n/i18n';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    @let p = project();
    @let t = i18n.t();
    <article class="card project-card">
      @if (p.company || p.period) {
        <p class="card-eyebrow">{{ p.company }}@if (p.company && p.period) { · }{{ p.period }}</p>
      }
      <h3>{{ p.name }}</h3>
      <p class="muted">{{ p.summary }}</p>
      @if (detailed()) { <p>{{ p.description }}</p> }
      @if (p.highlight) {
        <p class="card-highlight"><strong>{{ p.highlight.value }}</strong> {{ p.highlight.label }}</p>
      }
      <ul class="tags">
        @for (tag of p.tech; track tag) { <li>{{ tag }}</li> }
      </ul>
      <div class="card-links">
        @if (p.writeUp) { <a [routerLink]="i18n.link(p.writeUp)">{{ t.projects.readWriteUp }}</a> }
        @if (p.repoUrl) { <a [href]="p.repoUrl" target="_blank" rel="noopener">{{ t.projects.code }}</a> }
        @if (p.liveUrl) { <a [href]="p.liveUrl" target="_blank" rel="noopener">{{ t.projects.live }}</a> }
        @if (!p.writeUp && !p.repoUrl && !p.liveUrl) { <a [routerLink]="i18n.link('/projects')">{{ t.projects.readCaseStudy }}</a> }
      </div>
    </article>
  `,
})
export class ProjectCard {
  protected readonly i18n = inject(LangService);
  readonly project = input.required<Project>();
  readonly detailed = input(false);
}
