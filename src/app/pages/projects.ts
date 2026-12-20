import { Component, inject } from '@angular/core';
import { PROJECTS } from '../content/profile';
import { SeoService } from '../shared/seo.service';
import { ProjectCard } from '../shared/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  template: `
    <h1>Projects</h1>
    <p class="lead">A selection of things I have designed, built and shipped.</p>
    <div class="grid">
      @for (p of projects; track p.name) { <app-project-card [project]="p" [detailed]="true" /> }
    </div>
  `,
})
export class ProjectsPage {
  protected readonly projects = PROJECTS;
  constructor() {
    inject(SeoService).set({ title: 'Projects', path: '/projects', description: 'Selected software projects.' });
  }
}
