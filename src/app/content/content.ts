import {
  CERTIFICATIONS, Certification, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SERVICES, SKILLS,
} from './profile';
import {
  CERTIFICATIONS_ES, EDUCATION_ES, EXPERIENCE_ES, PROFILE_ES, PROJECTS_ES, SERVICES_ES,
  SKILL_GROUPS_ES, SKILL_ITEMS_ES, dateEs,
} from './profile.es';
import { PRODUCTS, PRODUCTS_ES } from './products';

const EN = {
  profile: PROFILE,
  skills: SKILLS,
  projects: PROJECTS,
  experience: EXPERIENCE,
  education: EDUCATION,
  certifications: CERTIFICATIONS as Certification[],
  services: SERVICES,
  products: PRODUCTS,
};

export type Content = typeof EN;

/** Spanish content: the English data with every translated field swapped in. */
const ES: Content = {
  profile: { ...PROFILE, ...PROFILE_ES },
  skills: SKILLS.map((s) => ({
    group: SKILL_GROUPS_ES[s.group] ?? s.group,
    items: s.items.map((i) => SKILL_ITEMS_ES[i] ?? i),
  })),
  projects: PROJECTS.map((p) => ({
    ...p,
    ...PROJECTS_ES[p.name],
    period: p.period ? dateEs(p.period) : p.period,
  })),
  experience: EXPERIENCE.map((j) => ({
    ...j,
    ...EXPERIENCE_ES[`${j.company}|${j.start}`],
    start: dateEs(j.start),
    end: dateEs(j.end),
  })),
  education: EDUCATION.map((e) => ({ ...e, ...EDUCATION_ES[e.degree] })),
  certifications: CERTIFICATIONS.map((c) => ({
    ...c,
    ...CERTIFICATIONS_ES[c.name],
    issued: dateEs(c.issued, true),
  })),
  services: SERVICES.map((s) => ({ ...s, ...SERVICES_ES[s.id] })),
  products: PRODUCTS.map((p) => ({ ...p, ...PRODUCTS_ES[p.slug] })),
};

export function content(lang: 'en' | 'es'): Content {
  return lang === 'es' ? ES : EN;
}
