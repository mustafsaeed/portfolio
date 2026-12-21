// ─────────────────────────────────────────────────────────────────────────────
// All personal content for the site lives here.
// Blog posts live in /content/blog/*.md.
// ─────────────────────────────────────────────────────────────────────────────

export interface Project {
  name: string;
  summary: string;
  description: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  /** Company or context the project was built in. */
  company?: string;
  /** e.g. '2025 – present'. */
  period?: string;
  /** Your role on the project. */
  role?: string;
  /** One headline result, shown as a callout. */
  highlight?: { value: string; label: string };
  /** Site path of a blog post about this project, e.g. '/blog/my-post'. */
  writeUp?: string;
}

export interface Job {
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  summary?: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

// Set to true to show the Blog page, its nav item and "Latest writing" on Home.
export const SHOW_BLOG = true;

export const PROFILE = {
  name: 'Mustafa Saeed',
  title: 'Senior Software Engineer',
  tagline: 'Senior software engineer at Electronic Arts, building internal platforms that help game studios deliver and test their games faster.',
  location: 'Madrid, Spain',
  city: 'Madrid',
  country: 'ES',
  employer: 'Electronic Arts',
  siteUrl: 'https://m-saeed.dev',
  email: 'contact@m-saeed.dev',
  about: [
    'I am a senior software engineer with more than six years of experience building full-stack applications with .NET, SQL Server, Angular, Azure and AWS.',
    'At Electronic Arts I am part of the team modernizing the internal build distribution system, which cut build delivery to EA studios from a couple of hours to under 30 minutes, and I lead a playtesting platform that gives game creators faster feedback. Before EA, I spent more than three years at EPAM building insurance platforms for a major U.S. client.',
  ],
  links: {
    github: 'https://github.com/mustafsaeed',
    linkedin: 'https://www.linkedin.com/in/mustafsaeed/',
  },
  // Create a free form at https://formspree.io and paste its id (the part after /f/).
  formspreeId: 'mzegjpje',
  resumePdf: '/resume.pdf',
  // Default image shown when a page is shared on LinkedIn, X, Slack, etc. (1200×630).
  ogImage: '/og-image.png',
  // Cloudflare Web Analytics site token (Cloudflare dashboard → Web Analytics → your site).
  // Leave empty to turn analytics off.
  cloudflareAnalyticsToken: '71686a31ee5e49f98548125a04488bc8',
};

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript'] },
  { group: 'Back end', items: ['.NET', '.NET Core', 'ASP.NET', 'SQL Server'] },
  { group: 'Front end', items: ['Angular'] },
  { group: 'Cloud & DevOps', items: ['Azure', 'AWS', 'Docker', 'Jenkins', 'Git', 'CI/CD'] },
  { group: 'Other', items: ['Data structures and algorithms'] },
];

export const PROJECTS: Project[] = [
  {
    name: 'Build distribution system',
    summary: 'A new system that delivers game builds to EA studios in under 30 minutes instead of a couple of hours.',
    description:
      'Part of the team modernizing EA’s internal build distribution. I design and build backend services, work with studio teams to roll the new system out with minimal disruption, and improve its reliability, monitoring and scale so studios in several locations receive large builds consistently.',
    tech: ['.NET', 'SQL Server', 'Azure', 'AWS', 'CI/CD'],
    featured: true,
    company: 'Electronic Arts',
    period: '2025 – present',
    role: 'Senior Software Engineer',
    highlight: { value: '< 30 min', label: 'build delivery to studios, down from a couple of hours' },
  },
  {
    name: 'Playtesting platform',
    summary: 'A platform that gives game creators faster feedback cycles and lets them run more playtests.',
    description:
      'I lead its development: defining the technical architecture and roadmap, working with game creators, producers and UX researchers to turn their needs into features, and building tools to schedule playtests, recruit players and collect their feedback in one place.',
    tech: ['.NET', 'SQL Server', 'Azure', 'AWS'],
    featured: true,
    company: 'Electronic Arts',
    period: '2025 – present',
    role: 'Senior Software Engineer',
    highlight: { value: 'Faster feedback', label: 'and more playtests for game creators' },
  },
  {
    name: 'Homelab platform',
    summary: 'A self-hosted lab with a dedicated firewall, a Proxmox host, a k3s cluster and a cloud VPN relay, all managed as code.',
    description:
      'I designed and built it to learn the infrastructure layers under my day-to-day work. Terraform creates the VMs, DNS records and cloud resources, Ansible configures them, ArgoCD deploys to Kubernetes and Vault holds the secrets. Internal services get trusted HTTPS from my own certificate authority, and a React + Node.js dashboard shows the health of every service.',
    tech: ['Terraform', 'Ansible', 'Kubernetes (k3s)', 'Proxmox', 'OPNsense', 'WireGuard', 'Vault', 'ArgoCD', 'React', 'Node.js'],
    featured: true,
    company: 'Personal project',
    period: '2026 – present',
    role: 'Designer and builder',
    highlight: { value: '0 open ports', label: 'at home: remote access goes through a cloud VPN relay' },
    writeUp: '/blog/homelab-architecture',
  },
  {
    name: 'Insurance claims and estimation platform',
    summary: 'Applications for claims processing and estimation for one of EPAM’s major U.S. clients.',
    description:
      'Built features across frontend and backend that improved accuracy and collaboration between insurers, adjusters and contractors, and worked on a core calculation engine for precise property-insured sum calculations.',
    tech: ['.NET', 'Angular', 'TypeScript'],
    company: 'EPAM Systems',
    period: '2022 – 2025',
    role: '.NET Software Engineer, then Senior',
  },
];

export const EXPERIENCE: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Electronic Arts (EA)',
    location: 'Madrid, Spain',
    start: 'Dec 2025',
    end: 'Present',
    summary: 'I build internal platforms that help EA’s game studios deliver and test their games faster.',
    highlights: [
      'Part of the team modernizing EA’s internal build distribution system with a new solution that cut build delivery to EA studios from a couple of hours to under 30 minutes',
      'Designing and building backend services in .NET and SQL Server for the new build distribution solution',
      'Working with studio teams to understand their build workflows and roll out the new system with minimal disruption',
      'Improving reliability and monitoring so studios receive builds consistently and failures are detected early',
      'Scaling the system to handle large game builds across multiple studios and locations',
      'Leading the development of a playtesting platform that gives game creators faster feedback cycles and lets them run more playtests',
      'Defining the technical architecture and roadmap for the playtesting platform',
      'Working with game creators, producers and UX researchers to turn their needs into features',
      'Building tools to schedule playtests, recruit players and collect their feedback in one place',
      'Deploying and running services on Azure and AWS with CI/CD pipelines',
    ],
  },
  {
    role: 'Senior .NET Software Engineer',
    company: 'EPAM Spain',
    location: 'Spain',
    start: 'Feb 2025',
    end: 'Nov 2025',
    summary:
      'Built and refined applications for claims processing and estimation, improving accuracy and collaboration between insurers, adjusters and contractors, for one of EPAM’s major U.S. clients.',
    highlights: [
      'Implementing and optimizing features across frontend and backend systems',
      'Driving feature development from concept through deployment',
      'Enhancing business logic to improve system performance and accuracy',
      'Investigating and resolving high-priority client issues',
      'Reviewing code and mentoring team members to foster collaboration and best practices',
    ],
  },
  {
    role: '.NET Software Engineer',
    company: 'EPAM Spain',
    location: 'Spain',
    start: 'Aug 2022',
    end: 'Jan 2025',
    summary:
      'Worked on a suite of applications for property insurance companies for one of EPAM’s largest U.S. clients, featuring a core calculation engine for precise property-insured sum calculations.',
    highlights: [
      'Implementing new business features on both backend and frontend',
      'Managing the end-to-end introduction of specific features from design to production',
      'Making adjustments to business logic to ensure proper system functionality',
      'Resolving urgent client issues',
      'Analyzing and addressing security vulnerabilities',
      'Conducting code reviews and sharing knowledge with team members',
    ],
  },
  {
    role: 'Angular Web Developer',
    company: 'EME International',
    start: 'Jun 2020',
    end: 'Jul 2022',
    highlights: [
      'Worked with development and testing teams to build robust solutions that met client requirements',
      'Developed scalable and extensible solutions to adopt client requirements quickly',
      'Edugram, an e-learning platform delivering online courses to students across Egypt: built the Angular web portal, including live video streaming on the OpenTok stack',
      'O7 Therapy, a research-based online platform supporting mental wellness: built the Angular web portal',
    ],
  },
  {
    role: 'Full-Stack .NET Developer',
    company: 'Y Solutions',
    start: 'Oct 2019',
    end: 'Jun 2020',
    highlights: [
      'Delivered performance-driven and user-centric websites that met all business requirements',
      'Gathered and defined customer requirements to develop clear specifications for project plans',
      'Managed development milestones from initial steps to final delivery',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Microsoft',
    start: 'Jun 2017',
    end: 'Oct 2017',
    highlights: [
      'Developed solutions using ASP.NET, Xamarin and the Bot Framework',
      'Hosted and developed on the Microsoft Azure stack',
      'Built a tool for Microsoft managers to track employees’ skills and guide them to learn new ones',
    ],
  },
  {
    role: 'Mobile Developer Intern',
    company: 'Xamarin Academy',
    start: 'Apr 2017',
    end: 'Jun 2017',
    summary: 'Xamarin Academy was an initiative by Microsoft, TMentors and Link Development.',
    highlights: [
      'Developed mobile applications for Android, iOS and Windows Phone',
      'Developed RESTful APIs to serve and process mobile app data',
    ],
  },
];

export interface Service {
  /** Stable id, also used to match the Spanish translation. */
  id: string;
  name: string;
  summary: string;
  includes: string[];
  goodFor: string;
  tech: string[];
  /** Shows a "New" label on the card. */
  isNew?: boolean;
}

// Freelance services shown on the "Work with me" page.
export const SERVICES: Service[] = [
  {
    id: 'backends',
    name: '.NET & Azure backends',
    summary: 'APIs, background services and cloud applications built on .NET and Azure, designed to be reliable, observable and easy to change.',
    includes: ['API and data model design', 'Authentication and authorization', 'SQL Server and Azure storage', 'CI/CD pipelines and deployment to Azure'],
    goodFor: 'Startups that need a solid backend, and teams that need extra senior capacity.',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'Azure'],
  },
  {
    id: 'modernization',
    name: 'Legacy .NET modernization',
    summary: 'Moving .NET Framework applications to modern .NET and the cloud, step by step, without stopping the business.',
    includes: ['Assessment and migration plan', 'Incremental migration with tests', 'Containerization', 'Hosting on Azure or AWS'],
    goodFor: 'Companies running business-critical apps on an old .NET stack.',
    tech: ['.NET Framework', '.NET', 'Docker', 'Azure', 'AWS'],
  },
  {
    id: 'review',
    name: 'Code & architecture review',
    summary: 'An independent senior review of your codebase or system design, with a written report and prioritized recommendations.',
    includes: ['Architecture and code quality', 'Performance and scalability', 'Security basics', 'Cloud setup and cost'],
    goodFor: 'Teams before a big launch, a funding round or a rewrite decision.',
    tech: ['.NET', 'Angular', 'Azure', 'AWS'],
  },
  {
    id: 'angular',
    name: 'Angular frontends',
    summary: 'New Angular applications, or existing ones made faster, easier to maintain and up to date with recent Angular versions.',
    includes: ['Component and state architecture', 'Upgrades and migration to signals', 'Server-side rendering and SEO', 'Accessibility and performance'],
    goodFor: 'Products with an Angular app that has grown hard to change.',
    tech: ['Angular', 'TypeScript', 'RxJS', 'Signals'],
  },
  {
    id: 'ai',
    name: 'AI features and automation',
    summary:
      'Add practical AI to the systems you already have, and automate repetitive work with AI-powered workflows. Built with proper evaluation, cost control and data privacy, so it works in production, not just in a demo.',
    includes: [
      'Workflow automation: triaging tickets and emails, routing requests, generating reports',
      'Extracting data from documents, invoices and forms',
      'Search and Q&A over your internal documents',
      'AI assistants connected to your existing apps and tools',
      'Evaluation, cost control and data privacy',
    ],
    goodFor: 'Teams that want to try AI on a real problem, or stop doing the same manual work every week, without rebuilding their stack.',
    tech: ['.NET', 'Azure', 'LLM APIs', 'RAG', 'Automation'],
    isNew: true,
  },
];

export const EDUCATION: Education[] = [
  { degree: 'B.A. Business Administration', school: 'Cairo University, Egypt', year: '2013 – 2017' },
];

export interface Certification {
  name: string;
  issuer: string;
  /** Month and year it was earned, e.g. 'May 2023'. */
  issued: string;
  /** ISO date (YYYY-MM) used for sorting and structured data. */
  issuedIso: string;
  /** Exam code, if any. */
  code?: string;
  /** Public link where anyone can verify it (e.g. a Microsoft Learn or Credly share link). */
  credentialUrl?: string;
  description?: string;
  skills?: string[];
}

// Add a new object here for every certification you earn; the newest is shown first.
export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Microsoft Certified: Azure Developer Associate',
    issuer: 'Microsoft',
    issued: 'May 2023',
    issuedIso: '2023-05',
    code: 'AZ-204',
    credentialUrl: 'https://learn.microsoft.com/en-us/users/mustafasaeed-9297/credentials/e37886ce52217158',
    description: 'Designing, building, testing and maintaining cloud applications and services on Microsoft Azure.',
    skills: ['Azure compute', 'Azure Storage', 'Security', 'Monitoring', 'API Management', 'Event-based solutions'],
  },
];
