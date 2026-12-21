import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PROFILE, PROJECTS, SHOW_BLOG, SKILLS } from '../content/profile';
import { POSTS } from '../content/posts.generated';
import { SeoService } from '../shared/seo.service';
import { ProjectCard } from '../shared/project-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe, ProjectCard],
  template: `
    <section class="hero">
      <p class="eyebrow">{{ profile.title }}</p>
      <h1>Hi, I'm {{ profile.name }}.</h1>
      <p class="lead">{{ profile.tagline }}</p>
      <div class="actions">
        <a class="btn primary" routerLink="/projects">View projects</a>
        <a class="btn" routerLink="/contact">Get in touch</a>
      </div>
    </section>

    <section>
      <h2>About</h2>
      @for (p of profile.about; track $index) {
        <p>{{ p }}</p>
      }
      <div class="skills">
        @for (s of skills; track s.group) {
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
        <h2>Featured projects</h2>
        <a routerLink="/projects">All projects →</a>
      </div>
      <div class="grid">
        @for (p of featured; track p.name) { <app-project-card [project]="p" /> }
      </div>
    </section>

    <!-- @if (latest.length) {
      <section>
        <div class="section-head">
          <h2>Latest writing</h2>
          <a routerLink="/blog">All posts →</a>
        </div>
        <ul class="post-list">
          @for (post of latest; track post.slug) {
            <li>
              <a [routerLink]="['/blog', post.slug]">{{ post.title }}</a>
              <time [attr.datetime]="post.date">{{ post.date | date: 'mediumDate' }}</time>
            </li>
          }
        </ul>
      </section>
    } -->
  `,
})
export class HomePage {
  protected readonly profile = PROFILE;
  protected readonly skills = SKILLS;
  protected readonly featured = PROJECTS.filter((p) => p.featured);
  protected readonly latest = SHOW_BLOG ? POSTS.slice(0, 3) : [];

  constructor() {
    const seo = inject(SeoService);
    seo.set({
      path: '/',
      jsonLd: [
        seo.person(),
        {
          '@type': 'WebSite',
          '@id': `${PROFILE.siteUrl}/#website`,
          name: PROFILE.name,
          url: PROFILE.siteUrl,
          publisher: { '@id': `${PROFILE.siteUrl}/#person` },
        },
      ],
    });
  }
}
