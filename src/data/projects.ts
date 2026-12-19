export type ProjectCategory =
  | 'Todos'
  | 'Desarrollo Web'
  | 'Desarrollo .NET'
  | 'Bases de Datos'
  | 'Sistemas & Compiladores'

export interface Project {
  id: string
  domain: string
  title: string
  category: Exclude<ProjectCategory, 'Todos'>
  year: string
  problem: string
  solution: string
  technologies: string[]
  githubUrl?: string
  demoUrl?: string
}

export interface TimelineEntry {
  id: string
  type: 'education' | 'experience'
  title: string
  organization: string
  period: string
  badge: string
  description: string
  highlights: string[]
}

export interface SkillGroup {
  title: string
  subtitle: string
  items: string[]
}

export interface NavItem {
  id: string
  label: string
  href: string
}

export const PROFILE = {
  fullName: 'Martin Gabriel Alejandro Barreto',
  shortName: 'Martin Barreto',
  role: 'Estudiante de Ingeniería en Sistemas de Información (4to Año - UTN)',
  secondaryRole: 'Técnico Mecánico Electricista',
  executiveSummary:
    'Estudiante avanzado de Ingeniería en Sistemas de Información (4.° año, UTN) y Técnico Mecánico Electricista, enfocado en el desarrollo de software, el diseño de arquitecturas mantenibles y la gestión de bases de datos relacionales. Cuento con experiencia práctica en la creación y mejora de aplicaciones web y sistemas a medida combinando fundamentos sólidos de computación con criterio técnico, atención al cliente y visión de procesos productivos.',
  location: 'Entre Ríos, Argentina',
  email: 'barretomartin4633@gmail.com',
  phone: '(+54) 3455-404227',
  githubUrl: 'https://github.com/BarretoMartin',
  linkedinUrl: 'https://linkedin.com/',
  milestones: [
    { label: 'Formación Universitaria', value: 'UTN · 4to Año en curso' },
    { label: 'Idiomas', value: 'Español (Nativo) · Inglés Avanzado' },
    { label: 'Título Técnico', value: 'Técnico Mecánico Electricista' },
    { label: 'Especialización', value: 'Backend .NET · SQL · Arquitectura' },
  ],
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'perfil', label: 'Perfil', href: '#perfil' },
  { id: 'trayectoria', label: 'Trayectoria', href: '#trayectoria' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'habilidades', label: 'Habilidades', href: '#habilidades' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
]

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'utn-sistemas',
    type: 'education',
    title: 'Ingeniería en Sistemas de Información',
    organization: 'Universidad Tecnológica Nacional (UTN)',
    period: '2023 — Actualidad',
    badge: '4to Año en curso',
    description:
      'Formación integral en ingeniería de software, arquitectura en capas, bases de datos relacionales, teoría de compiladores, algoritmos y diseño de sistemas de información.',
    highlights: ['Arquitectura .NET & DDD', 'Diseño Relacional & SQL', 'Teoría de Lenguajes & BNF'],
  },
  {
    id: 'ferreteria-barreto',
    type: 'experience',
    title: 'Atención al cliente y asesoramiento técnico',
    organization: 'Ferretería Barreto',
    period: '2023 — 2025',
    badge: 'Experiencia Laboral',
    description:
      'Asesoramiento técnico especializado en herramientas, materiales eléctricos y componentes mecánicos. Diagnóstico de necesidades del cliente y gestión operativa diaria.',
    highlights: ['Asesoramiento Técnico', 'Resolución de Consultas', 'Gestión de Stock'],
  },
  {
    id: 'metalurgica-barreto',
    type: 'experience',
    title: 'Auxiliar metalúrgico y procesos de producción',
    organization: 'Metalúrgica Barreto',
    period: '2023 — 2025',
    badge: 'Experiencia Laboral',
    description:
      'Colaboración directa en procesos de manufactura metalúrgica, control dimensional, interpretación de planos técnicos y optimización de flujos de trabajo en planta.',
    highlights: ['Procesos Productivos', 'Control Dimensional', 'Trabajo en Equipo'],
  },
  {
    id: 'eet-n1',
    type: 'education',
    title: 'Técnico Mecánico Electricista',
    organization: 'Escuela de Educación Técnica EET N°1',
    period: '2022',
    badge: 'Título Secundario Técnico',
    description:
      'Formación técnica orientada a instalaciones eléctricas, sistemas mecánicos, metrología industrial y mantenimiento preventivo y correctivo.',
    highlights: ['Electrotecnia', 'Lectura de Planos', 'Sistemas Industriales'],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'metalurgica-barreto-web',
    domain: 'Desarrollo Web · Frontend',
    title: 'Metalúrgica Barreto — Sitio Web Corporativo',
    category: 'Desarrollo Web',
    year: '2026',
    problem:
      'Un taller metalúrgico familiar necesitaba presencia digital profesional para exhibir sus servicios (estructuras metálicas residenciales, zinguería, corte láser y extractores eólicos) y recibir consultas de presupuesto de forma directa desde celulares y escritorio.',
    solution:
      'Diseño y desarrollo de una landing page responsiva con arquitectura Bento Grid, optimización SEO/Open Graph, animaciones suaves en scroll, mapa embebido de Google Maps y formulario de contacto asíncrono integrado con Web3Forms y notificaciones tipo toast.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Web3Forms', 'SEO'],
    githubUrl: 'https://github.com/BarretoMartin/NOMBRE_DEL_REPO',
  },
  {
    id: 'dotnet-abp-architecture',
    domain: 'Desarrollo de Software · .NET',
    title: 'Architecture & API Platform (.NET / ABP)',
    category: 'Desarrollo .NET',
    year: '2025',
    problem:
      'Necesidad de estructurar una API empresarial escalable evitando el acoplamiento entre reglas de negocio, acceso a datos y exposición de endpoints REST.',
    solution:
      'Implementación por capas aplicando Domain-Driven Design (DDD) sobre .NET 8 y ABP Framework, con Entity Framework Core sobre SQL Server y contratos documentados en Swagger.',
    technologies: ['.NET 8', 'C#', 'ABP Framework', 'DDD', 'EF Core', 'SQL Server', 'Swagger'],
    githubUrl: 'https://github.com/BarretoMartin',
  },
  {
    id: 'mysql-relational-engine',
    domain: 'Bases de Datos · MySQL',
    title: 'Relational Database Engine (MySQL)',
    category: 'Bases de Datos',
    year: '2024',
    problem:
      'Garantizar consistencia referencial, trazabilidad automática de cambios y consultas eficientes en un dominio transaccional multi-entidad.',
    solution:
      'Modelado conceptual y lógico en UML con normalización estricta, implementación en MySQL mediante triggers de auditoría, vistas optimizadas y transacciones ACID.',
    technologies: ['MySQL', 'SQL', 'UML', 'Triggers', 'Vistas', 'Transacciones'],
  },
  {
    id: 'club-management-cpp',
    domain: 'Paradigmas · C++',
    title: 'Club Management System (OOP)',
    category: 'Sistemas & Compiladores',
    year: '2024',
    problem:
      'Administrar altas, cuotas y categorías heterogéneas de socios conservando el estado del sistema entre ejecuciones sin depender de un motor SQL externo.',
    solution:
      'Aplicación orientada a objetos en C++ con jerarquías de herencia, polimorfismo y un módulo dedicado de persistencia binaria directa en disco.',
    technologies: ['C++', 'OOP', 'Herencia', 'Polimorfismo', 'Persistencia en disco'],
  },
  {
    id: 'matrix-bnf-parser',
    domain: 'Sintaxis · BNF',
    title: 'Matrix Grammar & Language Parser',
    category: 'Sistemas & Compiladores',
    year: '2024',
    problem:
      'Validar sintácticamente expresiones algebraicas con matrices y sentencias de control de flujo dentro de un lenguaje de dominio específico.',
    solution:
      'Diseño de gramática formal en notación BNF libre de ambigüedades, análisis léxico/sintáctico y construcción de un Árbol de Sintaxis Abstracta (AST).',
    technologies: ['BNF', 'AST', 'Compiladores', 'Control de Flujo', 'Parsing'],
  },
  {
    id: 'traffic-infraction-algorithms',
    domain: 'Algoritmos · Estructuras',
    title: 'Traffic Infraction System',
    category: 'Bases de Datos',
    year: '2023',
    problem:
      'Consultar rápidamente infracciones acumuladas y ordenar registros de conductores frente a un volumen creciente de actas viales.',
    solution:
      'Sistema desarrollado sobre estructuras de datos indexadas y algoritmos eficientes de búsqueda y ordenamiento para emisión inmediata de reportes.',
    technologies: ['C++', 'Algoritmos', 'Estructuras de Datos', 'Indexación'],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Arquitectura',
    subtitle: 'Diseño de servicios y APIs empresariales',
    items: ['.NET 8', 'C#', 'ABP Framework', 'DDD', 'EF Core', 'Swagger / OpenAPI'],
  },
  {
    title: 'Datos & Fundamentos CS',
    subtitle: 'Persistencia relacional y teoría computacional',
    items: ['SQL Server', 'MySQL', 'Modelado UML', 'C++', 'OOP', 'BNF & AST', 'Algoritmos'],
  },
  {
    title: 'Frontend, Herramientas & Idiomas',
    subtitle: 'Ecosistema moderno e industrial',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Git / GitHub', 'Electromecánica', 'Inglés Avanzado'],
  },
]
