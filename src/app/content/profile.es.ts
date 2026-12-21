// Spanish translations of the content in profile.ts.
// Entries are matched to the English ones by name (projects, certifications), company + start
// date (jobs) or id (services). Anything without a translation here falls back to English,
// so a new English entry still shows up on the Spanish site until you translate it.
// Tech names, links and dates in data fields stay in profile.ts.

import type { Certification, Education, Job, Project, Service } from './profile';

export const PROFILE_ES = {
  title: 'Ingeniero de software sénior',
  tagline:
    'Ingeniero de software sénior en Electronic Arts. Construyo plataformas internas que ayudan a los estudios de videojuegos a entregar y probar sus juegos más rápido.',
  location: 'Madrid, España',
  ogImage: '/og-image-es.png',
  about: [
    'Soy ingeniero de software sénior con más de seis años de experiencia construyendo aplicaciones full-stack con .NET, SQL Server, Angular, Azure y AWS.',
    'En Electronic Arts formo parte del equipo que moderniza el sistema interno de distribución de builds, que ha reducido la entrega de builds a los estudios de EA de un par de horas a menos de 30 minutos, y dirijo una plataforma de playtesting que da a los creadores de juegos un feedback más rápido. Antes de EA, pasé más de tres años en EPAM construyendo plataformas de seguros para un importante cliente de EE. UU.',
  ],
};

/** Skill group names, in the same order as SKILLS in profile.ts. */
export const SKILL_GROUPS_ES: Record<string, string> = {
  Languages: 'Lenguajes',
  'Back end': 'Back end',
  'Front end': 'Front end',
  'Cloud & DevOps': 'Cloud y DevOps',
  Other: 'Otros',
};

export const SKILL_ITEMS_ES: Record<string, string> = {
  'Data structures and algorithms': 'Estructuras de datos y algoritmos',
};

export const PROJECTS_ES: Record<string, Partial<Project>> = {
  'Build distribution system': {
    name: 'Sistema de distribución de builds',
    summary: 'Un nuevo sistema que entrega los builds de los juegos a los estudios de EA en menos de 30 minutos, en lugar de un par de horas.',
    description:
      'Formo parte del equipo que moderniza la distribución interna de builds de EA. Diseño y construyo servicios de backend, trabajo con los equipos de los estudios para desplegar el nuevo sistema con las mínimas interrupciones, y mejoro su fiabilidad, su monitorización y su escala para que estudios en distintas ubicaciones reciban builds de gran tamaño de forma constante.',
    company: 'Electronic Arts',
    role: 'Ingeniero de software sénior',
    highlight: { value: '< 30 min', label: 'para entregar un build a los estudios, frente a un par de horas antes' },
  },
  'Playtesting platform': {
    name: 'Plataforma de playtesting',
    summary: 'Una plataforma que da a los creadores de juegos ciclos de feedback más rápidos y les permite hacer más playtests.',
    description:
      'Dirijo su desarrollo: defino la arquitectura técnica y la hoja de ruta, trabajo con creadores de juegos, productores e investigadores de UX para convertir sus necesidades en funcionalidades, y construyo herramientas para programar playtests, reclutar jugadores y recoger su feedback en un solo lugar.',
    company: 'Electronic Arts',
    role: 'Ingeniero de software sénior',
    highlight: { value: 'Feedback más rápido', label: 'y más playtests para los creadores de juegos' },
  },
  'Homelab platform': {
    name: 'Plataforma homelab',
    summary: 'Un laboratorio autoalojado con un firewall dedicado, un host Proxmox, un clúster k3s y un relay VPN en la nube, todo gestionado como código.',
    description:
      'Lo diseñé y construí para aprender las capas de infraestructura que hay debajo de mi trabajo diario. Terraform crea las máquinas virtuales, los registros DNS y los recursos en la nube, Ansible los configura, ArgoCD despliega en Kubernetes y Vault guarda los secretos. Los servicios internos tienen HTTPS de confianza gracias a mi propia autoridad de certificación, y un panel en React y Node.js muestra el estado de cada servicio.',
    company: 'Proyecto personal',
    role: 'Diseño y construcción',
    highlight: { value: '0 puertos abiertos', label: 'en casa: el acceso remoto pasa por un relay VPN en la nube' },
  },
  'Insurance claims and estimation platform': {
    name: 'Plataforma de siniestros y tasaciones',
    summary: 'Aplicaciones de gestión de siniestros y tasaciones para uno de los principales clientes de EPAM en EE. UU.',
    description:
      'Desarrollé funcionalidades de frontend y backend que mejoraron la precisión y la colaboración entre aseguradoras, peritos y contratistas, y trabajé en un motor de cálculo central para calcular con precisión las sumas aseguradas de inmuebles.',
    company: 'EPAM Systems',
    role: 'Ingeniero de software .NET y después sénior',
  },
};

/** Keyed by `${company}|${start}` of the English job. */
export const EXPERIENCE_ES: Record<string, Partial<Job>> = {
  'Electronic Arts (EA)|Dec 2025': {
    role: 'Ingeniero de software sénior',
    location: 'Madrid, España',
    summary: 'Construyo plataformas internas que ayudan a los estudios de videojuegos de EA a entregar y probar sus juegos más rápido.',
    highlights: [
      'Formo parte del equipo que moderniza el sistema interno de distribución de builds de EA con una nueva solución que ha reducido la entrega de builds a los estudios de un par de horas a menos de 30 minutos',
      'Diseño y construyo servicios de backend en .NET y SQL Server para la nueva solución de distribución de builds',
      'Trabajo con los equipos de los estudios para entender sus flujos de builds y desplegar el nuevo sistema con las mínimas interrupciones',
      'Mejoro la fiabilidad y la monitorización para que los estudios reciban los builds de forma constante y los fallos se detecten pronto',
      'Escalo el sistema para gestionar builds de gran tamaño en varios estudios y ubicaciones',
      'Dirijo el desarrollo de una plataforma de playtesting que da a los creadores de juegos ciclos de feedback más rápidos y les permite hacer más playtests',
      'Defino la arquitectura técnica y la hoja de ruta de la plataforma de playtesting',
      'Trabajo con creadores de juegos, productores e investigadores de UX para convertir sus necesidades en funcionalidades',
      'Construyo herramientas para programar playtests, reclutar jugadores y recoger su feedback en un solo lugar',
      'Despliego y opero servicios en Azure y AWS con pipelines de CI/CD',
    ],
  },
  'EPAM Spain|Feb 2025': {
    role: 'Ingeniero de software .NET sénior',
    location: 'España',
    summary:
      'Desarrollé y mejoré aplicaciones de gestión de siniestros y tasaciones, aumentando la precisión y la colaboración entre aseguradoras, peritos y contratistas, para uno de los principales clientes de EPAM en EE. UU.',
    highlights: [
      'Implementé y optimicé funcionalidades en sistemas de frontend y backend',
      'Impulsé el desarrollo de funcionalidades desde la idea hasta el despliegue',
      'Mejoré la lógica de negocio para aumentar el rendimiento y la precisión del sistema',
      'Investigué y resolví incidencias de alta prioridad del cliente',
      'Revisé código y mentoricé a compañeros para fomentar la colaboración y las buenas prácticas',
    ],
  },
  'EPAM Spain|Aug 2022': {
    role: 'Ingeniero de software .NET',
    location: 'España',
    summary:
      'Trabajé en un conjunto de aplicaciones para aseguradoras de inmuebles de uno de los mayores clientes de EPAM en EE. UU., con un motor de cálculo central para calcular con precisión las sumas aseguradas.',
    highlights: [
      'Implementé nuevas funcionalidades de negocio en backend y frontend',
      'Gestioné de principio a fin la incorporación de funcionalidades, desde el diseño hasta producción',
      'Ajusté la lógica de negocio para garantizar el correcto funcionamiento del sistema',
      'Resolví incidencias urgentes del cliente',
      'Analicé y corregí vulnerabilidades de seguridad',
      'Hice revisiones de código y compartí conocimiento con el equipo',
    ],
  },
  'EME International|Jun 2020': {
    role: 'Desarrollador web Angular',
    highlights: [
      'Trabajé con los equipos de desarrollo y pruebas para construir soluciones robustas que cumplían los requisitos del cliente',
      'Desarrollé soluciones escalables y extensibles para adaptarnos rápido a los requisitos del cliente',
      'Edugram, una plataforma de e-learning con cursos online para estudiantes de todo Egipto: construí el portal web en Angular, incluida la emisión de vídeo en directo con OpenTok',
      'O7 Therapy, una plataforma online basada en la investigación para el bienestar mental: construí el portal web en Angular',
    ],
  },
  'Y Solutions|Oct 2019': {
    role: 'Desarrollador .NET full-stack',
    highlights: [
      'Entregué sitios web centrados en el rendimiento y en el usuario que cumplían todos los requisitos de negocio',
      'Recogí y definí los requisitos de los clientes para elaborar especificaciones claras para los planes de proyecto',
      'Gestioné los hitos de desarrollo desde los primeros pasos hasta la entrega final',
    ],
  },
  'Microsoft|Jun 2017': {
    role: 'Ingeniero de software en prácticas',
    highlights: [
      'Desarrollé soluciones con ASP.NET, Xamarin y Bot Framework',
      'Alojé y desarrollé sobre la plataforma Microsoft Azure',
      'Construí una herramienta para que los responsables de Microsoft hicieran seguimiento de las habilidades de sus empleados y los orientaran para aprender otras nuevas',
    ],
  },
  'Xamarin Academy|Apr 2017': {
    role: 'Desarrollador móvil en prácticas',
    summary: 'Xamarin Academy fue una iniciativa de Microsoft, TMentors y Link Development.',
    highlights: [
      'Desarrollé aplicaciones móviles para Android, iOS y Windows Phone',
      'Desarrollé APIs RESTful para servir y procesar los datos de las aplicaciones móviles',
    ],
  },
};

export const EDUCATION_ES: Record<string, Partial<Education>> = {
  'B.A. Business Administration': { degree: 'Grado en Administración de Empresas', school: 'Universidad de El Cairo, Egipto' },
};

export const CERTIFICATIONS_ES: Record<string, Partial<Certification>> = {
  'Microsoft Certified: Azure Developer Associate': {
    description: 'Diseñar, construir, probar y mantener aplicaciones y servicios en la nube de Microsoft Azure.',
    skills: ['Computación en Azure', 'Azure Storage', 'Seguridad', 'Monitorización', 'API Management', 'Soluciones basadas en eventos'],
  },
};

export const SERVICES_ES: Record<string, Partial<Service>> = {
  backends: {
    name: 'Backends con .NET y Azure',
    summary: 'APIs, servicios en segundo plano y aplicaciones en la nube con .NET y Azure, diseñados para ser fiables, observables y fáciles de cambiar.',
    includes: ['Diseño de APIs y del modelo de datos', 'Autenticación y autorización', 'SQL Server y almacenamiento en Azure', 'Pipelines de CI/CD y despliegue en Azure'],
    goodFor: 'Startups que necesitan un backend sólido y equipos que necesitan más capacidad sénior.',
  },
  modernization: {
    name: 'Modernización de .NET heredado',
    summary: 'Migrar aplicaciones de .NET Framework a .NET moderno y a la nube, paso a paso y sin parar el negocio.',
    includes: ['Evaluación y plan de migración', 'Migración incremental con pruebas', 'Contenedorización', 'Alojamiento en Azure o AWS'],
    goodFor: 'Empresas con aplicaciones críticas sobre un stack .NET antiguo.',
  },
  review: {
    name: 'Revisión de código y arquitectura',
    summary: 'Una revisión sénior e independiente de tu código o del diseño de tu sistema, con un informe por escrito y recomendaciones priorizadas.',
    includes: ['Arquitectura y calidad del código', 'Rendimiento y escalabilidad', 'Fundamentos de seguridad', 'Configuración y coste en la nube'],
    goodFor: 'Equipos antes de un gran lanzamiento, una ronda de financiación o la decisión de reescribir.',
  },
  angular: {
    name: 'Frontends con Angular',
    summary: 'Aplicaciones nuevas con Angular, o aplicaciones existentes más rápidas, más fáciles de mantener y al día con las versiones recientes de Angular.',
    includes: ['Arquitectura de componentes y de estado', 'Actualizaciones y migración a signals', 'Renderizado en servidor y SEO', 'Accesibilidad y rendimiento'],
    goodFor: 'Productos con una aplicación Angular que se ha vuelto difícil de cambiar.',
  },
  ai: {
    name: 'Funcionalidades de IA y automatización',
    summary:
      'Añade IA práctica a los sistemas que ya tienes y automatiza el trabajo repetitivo con flujos de trabajo con IA. Con evaluación, control de costes y privacidad de datos, para que funcione en producción y no solo en una demo.',
    includes: [
      'Automatización de flujos: clasificar tickets y correos, enrutar solicitudes, generar informes',
      'Extracción de datos de documentos, facturas y formularios',
      'Búsqueda y respuestas sobre tus documentos internos',
      'Asistentes de IA conectados a tus aplicaciones y herramientas',
      'Evaluación, control de costes y privacidad de datos',
    ],
    goodFor: 'Equipos que quieren probar la IA en un problema real, o dejar de hacer el mismo trabajo manual cada semana, sin rehacer su stack.',
    tech: ['.NET', 'Azure', 'APIs de LLM', 'RAG', 'Automatización'],
  },
};

const MONTHS_ES: Record<string, string> = {
  Jan: 'ene.', Feb: 'feb.', Mar: 'mar.', Apr: 'abr.', May: 'may.', Jun: 'jun.',
  Jul: 'jul.', Aug: 'ago.', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'dic.',
};
const MONTHS_LONG_ES: Record<string, string> = {
  January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio',
  July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre',
};

/** 'Dec 2025' → 'dic. 2025', 'May 2023' → 'mayo de 2023' (long form), 'Present'/'present' → 'actualidad'. */
export function dateEs(text: string, long = false): string {
  if (/^present$/i.test(text)) return 'Actualidad';
  return text
    .replace(/\bpresent\b/i, 'actualidad')
    .replace(/\b([A-Z][a-z]{2,8})\s+(\d{4})\b/, (m, mon: string, year: string) => {
      const full = Object.keys(MONTHS_LONG_ES).find((k) => k.startsWith(mon));
      if (long && full) return `${MONTHS_LONG_ES[full]} de ${year}`;
      const short = MONTHS_ES[mon.slice(0, 3)];
      return short ? `${short} ${year}` : m;
    });
}
