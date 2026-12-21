import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { form, FormField, required, email, minLength, submit } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { PROFILE } from '../content/profile';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

interface ContactModel {
  name: string;
  email: string;
  message: string;
  _gotcha: string; // honeypot field for spam bots
}

@Component({
  selector: 'app-contact',
  imports: [FormField],
  template: `
    <h1>{{ t.contact.title }}</h1>
    <p class="lead">{{ t.contact.lead }}</p>

    <div class="contact-layout">
      @switch (status()) {
        @case ('sent') {
          <div class="notice success" role="status">{{ t.contact.sent }}</div>
        }
        @default {
          <form class="contact-form" (submit)="send($event)" novalidate>
            <label>
              {{ t.contact.name }}
              <input type="text" autocomplete="name" [formField]="f.name" />
              @if (f.name().touched() && f.name().invalid()) { <small class="error">{{ t.contact.nameError }}</small> }
            </label>
            <label>
              {{ t.contact.email }}
              <input type="email" autocomplete="email" [formField]="f.email" />
              @if (f.email().touched() && f.email().invalid()) { <small class="error">{{ t.contact.emailError }}</small> }
            </label>
            <label>
              {{ t.contact.message }}
              <textarea rows="6" [formField]="f.message"></textarea>
              @if (f.message().touched() && f.message().invalid()) { <small class="error">{{ t.contact.messageError }}</small> }
            </label>
            <input class="hp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" [formField]="f._gotcha" />
            @if (status() === 'error') {
              <div class="notice error" role="alert">
                {{ t.contact.failed }} <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>.
              </div>
            }
            <button class="btn primary" type="submit" [disabled]="status() === 'sending'">
              {{ status() === 'sending' ? t.contact.sending : t.contact.send }}
            </button>
          </form>
        }
      }

      <aside class="card">
        <h2>{{ t.contact.elsewhere }}</h2>
        <ul class="plain">
          <li><a [href]="'mailto:' + profile.email">{{ profile.email }}</a></li>
          <li><a [href]="profile.links.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
          @if (profile.links.github) { <li><a [href]="profile.links.github" target="_blank" rel="noopener">GitHub</a></li> }
        </ul>
      </aside>
    </div>
  `,
})
export class ContactPage {
  private readonly http = inject(HttpClient);
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly profile = PROFILE;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  private readonly model = signal<ContactModel>({ name: '', email: '', message: '', _gotcha: '' });
  protected readonly f = form(this.model, (p) => {
    required(p.name);
    required(p.email);
    email(p.email);
    required(p.message);
    minLength(p.message, 10);
  });

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.contact.title, path: '/contact', description: this.t.contact.seo });
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    await submit(this.f, async () => {
      this.status.set('sending');
      try {
        // Formspree free tier: 50 submissions/month, no backend needed.
        await firstValueFrom(
          this.http.post(`https://formspree.io/f/${PROFILE.formspreeId}`, this.model(), {
            headers: { Accept: 'application/json' },
          }),
        );
        this.status.set('sent');
      } catch {
        this.status.set('error');
      }
      return undefined;
    });
  }
}
