export const PROFILE = {
  name: 'Michael Steven Velásquez',
  role: 'Desarrollador de software',
  studio: 'Voran',
  location: 'Medellín, Colombia',
  /** Se muestra junto a una lámpara encendida en el inicio. */
  availability: 'Disponible para trabajar',
  summary:
    'Desarrollo aplicaciones web y móviles. Tengo experiencia en proyectos empresariales del Grupo EPM y creo productos digitales propios bajo la marca Voran.',
  /** Tecnologías principales, discretas, en el inicio. */
  mainTech: ['Angular', 'TypeScript', 'Ionic', 'Capacitor', 'C#', '.NET', 'Kotlin'],
  github: 'https://github.com/maicolthevlz',
  githubHandle: 'maicolthevlz',
  /** Sin URL verificada todavía: mientras sea null, LinkedIn no se muestra en ningún lado. */
  linkedin: null as string | null,
  email: 'michaelstevenvelasquezmontes@gmail.com',
  cv: 'cv/Michael-Velasquez-Hoja-de-vida.pdf',
  siteUrl: 'https://maicolthevlz.github.io',
};

export const EXPERIENCE = {
  role: 'Practicante de desarrollo de software',
  company: 'Julius2Grow',
  period: 'Julio – Diciembre 2026',
  summary:
    'Desarrollo y mantenimiento de aplicaciones web para empresas del Grupo EPM. Participación en la modernización de plataformas, desarrollo de formularios, integración de servicios y pruebas de software.',
  tech: ['Angular', 'C#', '.NET', 'SQL Server', 'GitLab', 'DNN'],
};

export const EDUCATION = {
  title: 'Técnica Laboral en Asistente en Desarrollo de Software',
  school: 'CESDE',
  city: 'Medellín',
  year: '2026',
  courses: ['Fundamentos de JavaScript · Platzi', 'Fundamentos de Scrum · ScrumStudy', 'Inglés para el empleo · CESDE'],
};

export interface Tech {
  name: string;
  /** Clave en TECH_ICONS; sin logo cuando no hay uno reconocible y libre. */
  icon?: string;
  /** Usada también en el trabajo profesional (Julius2Grow). */
  pro?: boolean;
}

export const TECH_GROUPS: { area: string; items: Tech[] }[] = [
  {
    area: 'Frontend',
    items: [
      { name: 'Angular', icon: 'angular', pro: true },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS y SCSS', icon: 'sass' },
      { name: 'Ionic', icon: 'ionic' },
    ],
  },
  {
    area: 'Backend',
    items: [
      { name: 'C#', pro: true },
      { name: '.NET', icon: 'dotnet', pro: true },
      { name: 'ASP.NET Core', icon: 'dotnet' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    area: 'Desarrollo móvil',
    items: [
      { name: 'Capacitor', icon: 'capacitor' },
      { name: 'Android', icon: 'android' },
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'Jetpack Compose', icon: 'compose' },
      { name: 'Java', icon: 'java' },
      { name: 'React Native', icon: 'react' },
    ],
  },
  {
    area: 'Bases de datos',
    items: [
      { name: 'SQL Server', pro: true },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'IndexedDB' },
    ],
  },
  {
    area: 'Herramientas y control de versiones',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitLab', icon: 'gitlab', pro: true },
      { name: 'DNN', pro: true },
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Android Studio', icon: 'androidstudio' },
    ],
  },
];

export const ABOUT = [
  'Soy Michael, desarrollador de software de Medellín, Colombia. Me especializo en el desarrollo de aplicaciones web y móviles, combinando mi experiencia en proyectos empresariales con la creación de productos propios.',
  'A través de Voran desarrollo aplicaciones enfocadas en resolver necesidades cotidianas, explorando nuevas tecnologías y fortaleciendo mis conocimientos en desarrollo de software.',
];
