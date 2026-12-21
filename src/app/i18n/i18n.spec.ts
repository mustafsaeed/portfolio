import { localePath } from './i18n';
import { content } from '../content/content';
import { dateEs } from '../content/profile.es';
import { PROJECTS, SERVICES } from '../content/profile';

describe('i18n', () => {
  it('builds Spanish paths under /es', () => {
    expect(localePath('en', '/projects')).toBe('/projects');
    expect(localePath('es', '/projects')).toBe('/es/projects');
    expect(localePath('es', '/')).toBe('/es');
  });

  it('translates CV dates', () => {
    expect(dateEs('Dec 2025')).toBe('dic. 2025');
    expect(dateEs('Present')).toBe('Actualidad');
    expect(dateEs('2025 – present')).toBe('2025 – actualidad');
    expect(dateEs('May 2023', true)).toBe('mayo de 2023');
  });

  it('serves Spanish content, keeping shared data', () => {
    const es = content('es');
    expect(es.profile.title).toBe('Ingeniero de software sénior');
    expect(es.projects.length).toBe(PROJECTS.length);
    expect(es.projects[0].tech).toEqual(PROJECTS[0].tech);
    expect(es.services.length).toBe(SERVICES.length);
    expect(content('en').profile.title).toBe('Senior Software Engineer');
  });
});
