import { Component, input } from '@angular/core';
import { Project } from '../content/profile';

@Component({
  selector: 'app-project-card',
  template: `
    @let p = project();
    <article class="card">
      <h3>{{ p.name }}</h3>
      <p class="muted">{{ p.summary }}</p>
      @if (detailed()) { <p>{{ p.description }}</p> }
      <ul class="tags">
        @for (t of p.tech; track t) { <li>{{ t }}</li> }
      </ul>
      <div class="card-links">
        @if (p.repoUrl) { <a [href]="p.repoUrl" target="_blank" rel="noopener">Code</a> }
        @if (p.liveUrl) { <a [href]="p.liveUrl" target="_blank" rel="noopener">Live</a> }
      </div>
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly detailed = input(false);
}
