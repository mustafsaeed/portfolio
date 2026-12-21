import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../content/profile';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    @let p = project();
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
        @for (t of p.tech; track t) { <li>{{ t }}</li> }
      </ul>
      <div class="card-links">
        @if (p.repoUrl) { <a [href]="p.repoUrl" target="_blank" rel="noopener">Code ↗</a> }
        @if (p.liveUrl) { <a [href]="p.liveUrl" target="_blank" rel="noopener">Live ↗</a> }
        @if (!p.repoUrl && !p.liveUrl) { <a routerLink="/projects">Read the case study →</a> }
      </div>
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly detailed = input(false);
}
