export type Lang = 'es' | 'en'

export interface Project {
  slug: string
  index: string
  name: string
  kind: string
  year: string
  tagline: string
  problem: string
  solution: string
  highlights: string[]
  stack: string[]
  metrics: Array<{ value: string; label: string }>
  image: string
  imageAlt: string
  demo: string
  code: string
}

export interface Copy {
  meta: { title: string; description: string }
  nav: { work: string; method: string; profile: string; contact: string; cv: string; menu: string }
  hero: {
    eyebrow: string
    name: string
    role: string
    statement: string
    secondary: string
    ctaWork: string
    ctaCv: string
    location: string
    availability: string
    photoAlt: string
    facts: Array<{ value: string; label: string }>
  }
  work: {
    eyebrow: string
    title: string
    intro: string
    problem: string
    approach: string
    stackLabel: string
    demo: string
    code: string
    projects: Project[]
  }
  method: {
    eyebrow: string
    title: string
    intro: string
    steps: Array<{ title: string; text: string; deliverable: string }>
  }
  skills: {
    eyebrow: string
    title: string
    intro: string
    groups: Array<{ title: string; items: string[] }>
  }
  profile: {
    eyebrow: string
    title: string
    paragraphs: string[]
    experienceTitle: string
    experience: Array<{ role: string; place: string; period: string; bullets: string[] }>
    educationTitle: string
    education: Array<{ title: string; place: string; period: string; note: string }>
    languagesTitle: string
    languages: string
  }
  contact: {
    eyebrow: string
    title: string
    text: string
    email: string
    emailLabel: string
    github: string
    linkedin: string
    whatsapp: string
    location: string
    availability: string
  }
  footer: { built: string; rights: string }
}

const projects: Project[] = [
  {
    slug: 'siged',
    index: '01',
    name: 'SIGED',
    kind: 'Análisis y diseño de sistemas',
    year: '2026',
    tagline: 'Un archivo institucional que sigue funcionando cuando se cae la red.',
    problem:
      'Miles de expedientes en papel, búsquedas que tomaban horas, préstamos anotados a mano y ninguna copia de respaldo. El sistema debía ordenar ese archivo sin depender de internet.',
    solution:
      'Analicé el proceso, modelé el dominio y construí una PWA offline-first: metadatos dinámicos por categoría, búsqueda instantánea, auditoría de cada cambio y exportación de inventario y documentos.',
    highlights: [
      'SRS, 12 casos de uso, diagramas UML, modelo entidad-relación y matriz de trazabilidad',
      'Persistencia local con IndexedDB y Dexie; instalable y usable sin conexión',
      'Búsqueda con MiniSearch, PDF con jsPDF, papelera con borrado lógico y auditoría',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind 4', 'Dexie', 'MiniSearch', 'jsPDF', 'PWA', 'Vitest', 'Playwright'],
    metrics: [
      { value: '18', label: 'pruebas unitarias' },
      { value: '3', label: 'flujos E2E' },
      { value: '100 %', label: 'offline' },
    ],
    image: '/projects/siged.png',
    imageAlt: 'Panel de control de SIGED con indicadores de documentos, categorías y auditoría',
    demo: 'https://jonneider.github.io/siged/',
    code: 'https://github.com/Jonneider/siged',
  },
  {
    slug: 'nexofactura',
    index: '02',
    name: 'NexoFactura',
    kind: 'Desarrollo full stack',
    year: '2026',
    tagline: 'Facturación completa: del catálogo al PDF, con la contabilidad cuadrada.',
    problem:
      'Los equipos pequeños facturan en hojas de cálculo: numeración duplicada, cobros sin seguimiento y PDFs armados a mano. Hacía falta un flujo único, auditable y rápido.',
    solution:
      'Construí un monorepo con API tipada de extremo a extremo y una interfaz que convierte la facturación en tres pasos. Numeración secuencial transaccional, PDF generado en el servidor y panel de cartera por cobrar.',
    highlights: [
      'Fastify 5 + SQLite nativo + Zod 4 + JWT con scrypt; contrato validado en cada borde',
      'React 19, TanStack Query y React Hook Form; gráficos de facturación con Recharts',
      'Numeración secuencial sin huecos, PDF con pdfkit y modo demo para GitHub Pages',
    ],
    stack: ['Fastify 5', 'Node 24', 'SQLite', 'Zod 4', 'JWT', 'React 19', 'TanStack Query', 'Recharts', 'pdfkit'],
    metrics: [
      { value: '28', label: 'pruebas de API y web' },
      { value: '8', label: 'flujos E2E' },
      { value: '6', label: 'clientes de ejemplo' },
    ],
    image: '/projects/nexofactura.png',
    imageAlt: 'Panel de NexoFactura con facturación por mes y productos más vendidos',
    demo: 'https://jonneider.github.io/nexofactura/',
    code: 'https://github.com/Jonneider/nexofactura',
  },
  {
    slug: 'documind',
    index: '03',
    name: 'DocuMind',
    kind: 'Inteligencia artificial aplicada',
    year: '2026',
    tagline: 'Pregúntale a tus documentos sin subirlos a ningún servidor.',
    problem:
      'Buscar una cláusula en decenas de PDFs sigue siendo leer a mano. Las herramientas de IA habituales exigen subir información privada y pagar una suscripción por consulta.',
    solution:
      'Implementé un pipeline RAG que corre entero en el navegador: extrae el texto, lo fragmenta, calcula embeddings y combina búsqueda semántica con BM25. Cada respuesta cita el fragmento exacto del que sale.',
    highlights: [
      'pdf.js, fragmentación con solape, embeddings y búsqueda híbrida α configurable, todo en el cliente',
      'Respuesta extractiva con citas y cobertura; LLM opcional compatible con OpenAI como mejora',
      '29 pruebas de lógica y 8 E2E en escritorio y móvil; demo con cuatro documentos reales',
    ],
    stack: ['React 19', 'TypeScript', 'pdf.js', 'transformers.js', 'BM25', 'IndexedDB', 'Zod 4', 'Playwright'],
    metrics: [
      { value: '29', label: 'pruebas de lógica' },
      { value: '8', label: 'flujos E2E' },
      { value: '0', label: 'servidores' },
    ],
    image: '/projects/documind.png',
    imageAlt: 'DocuMind respondiendo una pregunta con citas de la política de facturación',
    demo: 'https://jonneider.github.io/documind/',
    code: 'https://github.com/Jonneider/documind',
  },
]

const es: Copy = {
  meta: {
    title: 'Jonneider Almeida — Analista de Sistemas y Desarrollador Full Stack',
    description:
      'Portafolio de Jonneider Almeida, TSU en Análisis y Diseño de Sistemas. Análisis, modelado y desarrollo de aplicaciones web completas: SIGED, NexoFactura y DocuMind.',
  },
  nav: {
    work: 'Proyectos',
    method: 'Método',
    profile: 'Perfil',
    contact: 'Contacto',
    cv: 'Descargar CV',
    menu: 'Menú',
  },
  hero: {
    eyebrow: 'Analista de Sistemas · Desarrollador Full Stack',
    name: 'Jonneider Almeida',
    role: 'Diseño sistemas que la gente puede usar y sostengo el código hasta que funciona.',
    statement:
      'TSU en Análisis y Diseño de Sistemas. Trabajo en el tramo completo: entiendo el proceso, lo modelo, construyo la aplicación y la dejo probada y documentada. Tres proyectos públicos demuestran cada parte.',
    secondary:
      'Disponible para trabajo remoto, freelance o relación de dependencia. Español nativo, inglés técnico.',
    ctaWork: 'Ver los proyectos',
    ctaCv: 'Descargar CV',
    location: 'Guatire, Miranda · Venezuela',
    availability: 'Disponible de inmediato · Remoto',
    photoAlt: 'Retrato de Jonneider Almeida',
    facts: [
      { value: '03', label: 'proyectos públicos, cada uno con demo' },
      { value: '55', label: 'pruebas automatizadas en total' },
      { value: '100 %', label: 'de las demos funcionan sin servidor' },
    ],
  },
  work: {
    eyebrow: 'Trabajo seleccionado',
    title: 'Tres problemas distintos, el mismo rigor.',
    intro:
      'Un caso de análisis y diseño, uno de desarrollo full stack y uno de IA aplicada. Cada repositorio incluye documentación, pruebas y una demostración que se puede abrir sin instalar nada.',
    problem: 'El problema',
    approach: 'La solución',
    stackLabel: 'Stack',
    demo: 'Abrir demo',
    code: 'Ver código',
    projects,
  },
  method: {
    eyebrow: 'Cómo trabajo',
    title: 'Del proceso al repositorio, sin saltarme pasos.',
    intro:
      'No empiezo por el código. Primero entiendo cómo trabaja la organización y qué decisiones no se pueden equivocar; después construyo y verifico. Así se ve en SIGED, donde el análisis está en el repositorio.',
    steps: [
      {
        title: 'Analizar',
        text: 'Entrevistas, proceso actual, reglas de negocio y riesgos. Defino qué duele y qué debe cambiar antes de proponer pantallas.',
        deliverable: 'Alcance, actores, requisitos y criterios de aceptación',
      },
      {
        title: 'Modelar',
        text: 'Casos de uso, modelo de datos y flujos. Si el modelo no resiste una pregunta incómoda, la aplicación tampoco.',
        deliverable: 'UML, entidad-relación, SRS y trazabilidad',
      },
      {
        title: 'Construir',
        text: 'Interfaz y API con tipos compartidos, estados vacíos y de error resueltos, y decisiones registradas en ADR.',
        deliverable: 'Aplicación funcionando y documentación técnica',
      },
      {
        title: 'Verificar',
        text: 'Pruebas unitarias, de integración y de extremo a extremo en escritorio y móvil. La demo se publica sola con CI.',
        deliverable: 'Suite verde, build reproducible y despliegue automático',
      },
    ],
  },
  skills: {
    eyebrow: 'Herramientas',
    title: 'Lo que uso y para qué.',
    intro: 'Sin listas infinitas: cada herramienta está en al menos uno de los tres proyectos.',
    groups: [
      {
        title: 'Análisis y diseño',
        items: ['Levantamiento de procesos', 'SRS y casos de uso', 'UML', 'Modelo entidad-relación', 'Matriz de trazabilidad', 'Casos de prueba', 'BPMN'],
      },
      {
        title: 'Frontend',
        items: ['React 19', 'TypeScript estricto', 'Tailwind CSS 4', 'Vite', 'React Router', 'TanStack Query', 'React Hook Form', 'Zod', 'PWA'],
      },
      {
        title: 'Backend y datos',
        items: ['Node.js', 'Fastify 5', 'SQLite', 'SQL', 'JWT', 'scrypt', 'Python', 'PyQt6', 'PocketBase', 'PHP'],
      },
      {
        title: 'IA y recuperación',
        items: ['RAG', 'Embeddings', 'BM25 y búsqueda híbrida', 'transformers.js', 'pdf.js', 'Prompting con citas', 'APIs compatibles con OpenAI'],
      },
      {
        title: 'Calidad y entrega',
        items: ['Git y GitHub', 'GitHub Actions', 'Vitest', 'Playwright', 'Docker (básico)', 'Documentación técnica', 'Accesibilidad web'],
      },
    ],
  },
  profile: {
    eyebrow: 'Perfil',
    title: 'Formación reciente, práctica real.',
    paragraphs: [
      'Soy Técnico Superior Universitario en Análisis y Diseño de Sistemas, graduado en diciembre de 2026. Antes de terminar la carrera hice una pasantía de doce semanas en la que digitalicé un archivo documental completo y lo dejé funcionando en producción.',
      'Me interesa el trabajo donde el software tiene que ser confiable: procesos administrativos, datos que no se pueden perder y usuarios que no tienen tiempo para aprender una interfaz complicada. Prefiero entregar menos funciones bien resueltas que muchas a medias.',
    ],
    experienceTitle: 'Experiencia',
    experience: [
      {
        role: 'Practicante de análisis y desarrollo',
        place: 'Institución pública · pasantía profesional',
        period: 'Abril — junio 2026 · 12 semanas',
        bullets: [
          'Relevé el proceso de archivo y diseñé un sistema offline con PocketBase, Python y PyQt6 para registrar, buscar y conservar documentos.',
          'Implementé metadatos en JSON, borrado lógico, indexación y renombrado automático de PDF; reduje búsquedas de horas a segundos.',
          'Escribí pruebas, documenté la operación y capacité al personal que usa el sistema a diario.',
        ],
      },
      {
        role: 'Proyectos de portafolio autodirigidos',
        place: 'Análisis, desarrollo y despliegue',
        period: '2026 — actualidad',
        bullets: [
          'Construí y publiqué tres aplicaciones completas con documentación, pruebas automatizadas y demo en línea.',
          'Mantuve el mismo estándar en los tres: TypeScript estricto, CI en GitHub Actions y despliegue continuo en GitHub Pages.',
        ],
      },
    ],
    educationTitle: 'Formación',
    education: [
      {
        title: 'TSU en Análisis y Diseño de Sistemas',
        place: 'Universidad Nacional Experimental Politécnica de la Fuerza Armada (UNEFA)',
        period: 'Mayo 2023 — diciembre 2026',
        note: 'Graduación: 14 de diciembre de 2026',
      },
      {
        title: 'Formación autodidacta continua',
        place: 'Desarrollo web, bases de datos e inteligencia artificial aplicada',
        period: '2023 — actualidad',
        note: 'Cursos, documentación oficial y proyectos propios',
      },
    ],
    languagesTitle: 'Idiomas',
    languages: 'Español: nativo · Inglés: lectura técnica y documentación',
  },
  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proceso que ordenar o una aplicación que construir?',
    text: 'Escríbeme con el problema, el plazo y qué esperas del resultado. Respondo el mismo día hábil y puedo mostrarte el código de cualquier proyecto en una llamada.',
    email: 'Jonneidera@gmail.com',
    emailLabel: 'Escríbeme',
    github: 'github.com/Jonneider',
    linkedin: 'linkedin.com/in/jonneider-almeida-334ba7373',
    whatsapp: '+58 412 378 1508',
    location: 'Guatire, Miranda · Venezuela',
    availability: 'Remoto · Disponible de inmediato',
  },
  footer: {
    built: 'Diseñado y construido por Jonneider Almeida. React 19, TypeScript y Tailwind 4.',
    rights: '© 2026 Jonneider Almeida',
  },
}

const en: Copy = {
  meta: {
    title: 'Jonneider Almeida — Systems Analyst and Full Stack Developer',
    description:
      'Portfolio of Jonneider Almeida, Systems Analysis and Design graduate. Analysis, modeling and delivery of complete web applications: SIGED, NexoFactura and DocuMind.',
  },
  nav: {
    work: 'Work',
    method: 'Method',
    profile: 'Profile',
    contact: 'Contact',
    cv: 'Download CV',
    menu: 'Menu',
  },
  hero: {
    eyebrow: 'Systems Analyst · Full Stack Developer',
    name: 'Jonneider Almeida',
    role: 'I design systems people can actually use, and I stay with the code until it works.',
    statement:
      'Systems Analysis and Design graduate. I work across the whole span: understand the process, model it, build the application and leave it tested and documented. Three public projects show each part.',
    secondary:
      'Available for remote work, freelance or full-time roles. Native Spanish, technical English.',
    ctaWork: 'See the work',
    ctaCv: 'Download CV',
    location: 'Guatire, Miranda · Venezuela',
    availability: 'Available immediately · Remote',
    photoAlt: 'Portrait of Jonneider Almeida',
    facts: [
      { value: '03', label: 'public projects, each with a live demo' },
      { value: '55', label: 'automated tests in total' },
      { value: '100 %', label: 'of demos run without a server' },
    ],
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Three different problems, the same rigor.',
    intro:
      'One systems analysis case, one full stack build and one applied AI project. Every repository ships with documentation, tests and a demo anyone can open without installing a thing.',
    problem: 'The problem',
    approach: 'The solution',
    stackLabel: 'Stack',
    demo: 'Open demo',
    code: 'View code',
    projects: [
      {
        ...projects[0]!,
        kind: 'Systems analysis and design',
        tagline: 'An institutional archive that keeps working when the network goes down.',
        problem:
          'Thousands of paper records, searches that took hours, loans written by hand and no backup copy. The system had to bring order to that archive without relying on the internet.',
        solution:
          'I analyzed the process, modeled the domain and built an offline-first PWA: dynamic metadata per category, instant search, an audit trail for every change and inventory/document export.',
        highlights: [
          'SRS, 12 use cases, UML diagrams, entity-relationship model and traceability matrix',
          'Local persistence with IndexedDB and Dexie; installable and usable offline',
          'MiniSearch search, jsPDF export, soft-delete trash and full audit log',
        ],
        metrics: [
          { value: '18', label: 'unit tests' },
          { value: '3', label: 'E2E flows' },
          { value: '100 %', label: 'offline' },
        ],
      },
      {
        ...projects[1]!,
        kind: 'Full stack development',
        tagline: 'End-to-end invoicing: from catalog to PDF, with the books balanced.',
        problem:
          'Small teams invoice in spreadsheets: duplicated numbering, untracked payments and hand-made PDFs. They needed one auditable, fast flow.',
        solution:
          'I built a monorepo with an end-to-end typed API and an interface that turns invoicing into three steps. Transactional sequential numbering, server-generated PDF and a receivables dashboard.',
        highlights: [
          'Fastify 5 + native SQLite + Zod 4 + JWT with scrypt; every boundary validated',
          'React 19, TanStack Query and React Hook Form; billing charts with Recharts',
          'Gap-free sequential numbering, pdfkit PDFs and a demo mode for GitHub Pages',
        ],
        metrics: [
          { value: '28', label: 'API and web tests' },
          { value: '8', label: 'E2E flows' },
          { value: '6', label: 'sample clients' },
        ],
      },
      {
        ...projects[2]!,
        kind: 'Applied artificial intelligence',
        tagline: 'Ask your documents questions without uploading them anywhere.',
        problem:
          'Finding one clause across dozens of PDFs still means reading by hand. Typical AI tools require uploading private information and paying per query.',
        solution:
          'I implemented a RAG pipeline that runs entirely in the browser: extract text, chunk it, compute embeddings and combine semantic search with BM25. Every answer cites the exact passage it came from.',
        highlights: [
          'pdf.js, overlapping chunks, embeddings and configurable hybrid search, all client-side',
          'Extractive answers with citations and coverage; optional OpenAI-compatible LLM',
          '29 logic tests and 8 E2E flows on desktop and mobile; demo with four real documents',
        ],
        metrics: [
          { value: '29', label: 'logic tests' },
          { value: '8', label: 'E2E flows' },
          { value: '0', label: 'servers' },
        ],
      },
    ],
  },
  method: {
    eyebrow: 'How I work',
    title: 'From process to repository, without skipping steps.',
    intro:
      'I do not start with code. First I understand how the organization works and which decisions cannot go wrong; then I build and verify. That is visible in SIGED, where the analysis lives in the repository.',
    steps: [
      {
        title: 'Analyze',
        text: 'Interviews, current process, business rules and risks. I define what hurts and what must change before proposing screens.',
        deliverable: 'Scope, actors, requirements and acceptance criteria',
      },
      {
        title: 'Model',
        text: 'Use cases, data model and flows. If the model cannot answer a hard question, neither will the application.',
        deliverable: 'UML, entity-relationship, SRS and traceability',
      },
      {
        title: 'Build',
        text: 'Interface and API with shared types, resolved empty and error states, and decisions recorded in ADRs.',
        deliverable: 'Working application and technical documentation',
      },
      {
        title: 'Verify',
        text: 'Unit, integration and end-to-end tests on desktop and mobile. The demo deploys itself through CI.',
        deliverable: 'Green suite, reproducible build and automated deploy',
      },
    ],
  },
  skills: {
    eyebrow: 'Toolkit',
    title: 'What I use, and what for.',
    intro: 'No endless lists: every tool appears in at least one of the three projects.',
    groups: [
      {
        title: 'Analysis and design',
        items: ['Process discovery', 'SRS and use cases', 'UML', 'Entity-relationship model', 'Traceability matrix', 'Test cases', 'BPMN'],
      },
      {
        title: 'Frontend',
        items: ['React 19', 'Strict TypeScript', 'Tailwind CSS 4', 'Vite', 'React Router', 'TanStack Query', 'React Hook Form', 'Zod', 'PWA'],
      },
      {
        title: 'Backend and data',
        items: ['Node.js', 'Fastify 5', 'SQLite', 'SQL', 'JWT', 'scrypt', 'Python', 'PyQt6', 'PocketBase', 'PHP'],
      },
      {
        title: 'AI and retrieval',
        items: ['RAG', 'Embeddings', 'BM25 and hybrid search', 'transformers.js', 'pdf.js', 'Cited prompting', 'OpenAI-compatible APIs'],
      },
      {
        title: 'Quality and delivery',
        items: ['Git and GitHub', 'GitHub Actions', 'Vitest', 'Playwright', 'Docker (basic)', 'Technical writing', 'Web accessibility'],
      },
    ],
  },
  profile: {
    eyebrow: 'Profile',
    title: 'Recent training, real practice.',
    paragraphs: [
      'I hold a Higher University Technician degree in Systems Analysis and Design, graduating in December 2026. Before finishing, I completed a twelve-week internship where I digitized an entire document archive and left it running in production.',
      'I care about work where software has to be reliable: administrative processes, data that cannot be lost and users with no time to learn a complicated interface. I would rather ship fewer features done well than many done halfway.',
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        role: 'Analysis and development intern',
        place: 'Public institution · professional internship',
        period: 'April — June 2026 · 12 weeks',
        bullets: [
          'Mapped the archival process and designed an offline system with PocketBase, Python and PyQt6 to register, search and preserve documents.',
          'Implemented JSON metadata, soft deletion, indexing and automatic PDF renaming; reduced searches from hours to seconds.',
          'Wrote tests, documented operations and trained the staff who use the system daily.',
        ],
      },
      {
        role: 'Self-directed portfolio projects',
        place: 'Analysis, development and deployment',
        period: '2026 — present',
        bullets: [
          'Built and published three complete applications with documentation, automated tests and live demos.',
          'Held the same standard across all three: strict TypeScript, GitHub Actions CI and continuous deployment to GitHub Pages.',
        ],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        title: 'Higher Technician in Systems Analysis and Design',
        place: 'National Experimental Polytechnic University of the Armed Forces (UNEFA)',
        period: 'May 2023 — December 2026',
        note: 'Graduation: December 14, 2026',
      },
      {
        title: 'Continuous self-directed learning',
        place: 'Web development, databases and applied artificial intelligence',
        period: '2023 — present',
        note: 'Courses, official documentation and personal projects',
      },
    ],
    languagesTitle: 'Languages',
    languages: 'Spanish: native · English: technical reading and documentation',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Have a process to untangle or an application to build?',
    text: 'Send me the problem, the timeline and what you expect from the result. I reply within one business day and can walk you through any project code on a call.',
    email: 'Jonneidera@gmail.com',
    emailLabel: 'Email me',
    github: 'github.com/Jonneider',
    linkedin: 'linkedin.com/in/jonneider-almeida-334ba7373',
    whatsapp: '+58 412 378 1508',
    location: 'Guatire, Miranda · Venezuela',
    availability: 'Remote · Available immediately',
  },
  footer: {
    built: 'Designed and built by Jonneider Almeida. React 19, TypeScript and Tailwind 4.',
    rights: '© 2026 Jonneider Almeida',
  },
}

export const copy: Record<Lang, Copy> = { es, en }

export const CV_PATH = {
  es: '/cv/Jonneider-Almeida-CV-ES.pdf',
  en: '/cv/Jonneider-Almeida-CV-EN.pdf',
}
