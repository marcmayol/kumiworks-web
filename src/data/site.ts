export const SITE = {
  name: 'Kumi Works',
  url: 'https://kumiworks.dev',
  email: 'hola@kumiworks.dev',
  github: 'https://github.com/marcmayol',
  linkedin: 'https://www.linkedin.com/in/marc-mayol-orell',
  personal: 'https://marcmayol.com',
  linkedinCompany: 'https://www.linkedin.com/company/kumiworks',
};

export const DESCRIPTION =
  'Webs, apps, herramientas internas y sistemas de IA para empresas. En remoto, en español o en inglés, con alcance y presupuesto por escrito antes de empezar.';

export type Faq = { q: string; a: string };

export type Pack = {
  slug: 'insight' | 'build' | 'ai';
  photoAlt: string;
  name: string;
  title: string;
  description: string;
  hook: string;
  row: string;
  intro?: string;
  forWho: string;
  includesLabel: string;
  includes: string[];
  control?: string;
  faq: Faq[];
};

export const PACKS: Pack[] = [
  {
    slug: 'insight',
    photoAlt: 'Una agenda abierta sobre una mesa de madera, con lápices de colores y unas gafas',
    name: 'Pack Insight',
    title: 'Pack Insight: diagnóstico tecnológico y plan de IA para tu empresa',
    description:
      'Analizamos cómo trabaja tu empresa y te entregamos por escrito un plan por fases con las mejoras de tecnología e IA que más tiempo te ahorran.',
    hook: 'Saber dónde estás y qué conviene hacer.',
    row: 'Revisamos cómo trabaja tu empresa y te damos un plan por fases, por escrito, con lo que conviene automatizar primero.',
    forWho: 'Empresas que notan que pierden horas en tareas repetidas y no saben por dónde empezar.',
    includesLabel: 'Qué incluye',
    includes: [
      'Una reunión inicial para entender tu negocio y lo que quieres conseguir.',
      'Revisión de tus herramientas, procesos y datos.',
      'Las tareas que se pueden automatizar, con IA o sin ella.',
      'Un plan por fases, ordenado por impacto, por escrito y sin jerga.',
      'Una sesión final para explicarte el plan y resolver dudas.',
    ],
    faq: [
      { q: '¿Me obliga a contrataros después?', a: 'No. El plan es tuyo y puedes ejecutarlo con quien quieras.' },
      { q: '¿Cuánto cuesta?', a: 'Los precios son flexibles: dependen de tu empresa, del alcance y del presupuesto que tengas. Te damos el precio cerrado y por escrito antes de empezar.' },
      { q: '¿Cuánto tarda?', a: 'Depende de la empresa y de lo que haya que revisar. Te damos el plazo por escrito junto con el presupuesto.' },
    ],
  },
  {
    slug: 'build',
    photoAlt: 'Un escritorio blanco con un monitor, un pequeño árbol decorativo y flores, en una oficina luminosa',
    name: 'Pack Build',
    title: 'Pack Build: webs, apps y software a medida para empresas',
    description:
      'Webs, WordPress, apps para Android e iOS y herramientas internas a medida, conectadas con lo que ya usa tu empresa. Con SEO básico y formación.',
    hook: 'Construir o conectar lo que te falta.',
    row: 'Webs, apps y herramientas a medida, conectadas con lo que ya usa tu empresa, y formación para que las gestiones tú.',
    forWho: 'Empresas que necesitan una web o una app, o que tienen procesos propios que ninguna herramienta genérica resuelve bien.',
    includesLabel: 'Qué incluye',
    includes: [
      'Análisis de requisitos y diseño a medida con tu marca.',
      'Webs y WordPress adaptados al móvil, con SEO básico para que te encuentren en Google.',
      'Apps para Android e iOS, herramientas internas, CRM y paneles de gestión.',
      'Conexión con lo que ya usa tu empresa: APIs, CRM, ERP u hojas de cálculo.',
      'Automatización de tareas repetidas y migración de sistemas antiguos.',
      'Pruebas, puesta en marcha y formación para que cambies tú los contenidos.',
      'Los primeros meses de mantenimiento y soporte.',
    ],
    faq: [
      {
        q: '¿Web a medida o WordPress?',
        a: 'WordPress si vas a publicar a menudo y quieres editarlo tú. A medida si buscas velocidad y un diseño que no se parezca a otro.',
      },
      { q: '¿Tenemos que dejar las herramientas que usamos?', a: 'No. Conectamos lo nuevo con lo que ya tenéis.' },
      { q: '¿De quién es el código?', a: 'Vuestro. El código que escribimos para tu empresa es de tu empresa.' },
      {
        q: '¿Qué pasa cuando acaban los meses de soporte?',
        a: 'Sigues con una cuota mensual de mantenimiento, o te quedas el código y lo lleváis vosotros.',
      },
    ],
  },
  {
    slug: 'ai',
    photoAlt: 'Una persona escribe en una libreta junto a un portátil, vista desde arriba',
    name: 'Pack AI',
    title: 'Pack AI: soluciones de IA a medida para tu empresa',
    description:
      'Te ayudamos a incorporar la IA en tu empresa con productos a medida como AI Brain, asistentes, automatizaciones y formación para tu equipo.',
    hook: 'IA a medida para tu empresa, con tus reglas.',
    row: 'Te ayudamos a incorporar la IA en tu empresa con productos a medida, como AI Brain, y formamos a tu equipo para trabajar con ellos.',
    intro:
      'Nuestro producto estrella es AI Brain. Reúne documentos, procesos y lo que sabe tu equipo, para que cualquiera encuentre la respuesta en segundos.',
    forWho: 'Empresas que ya han probado la IA y quieren usarla en el trabajo de cada día.',
    includesLabel: 'Qué puede incluir',
    includes: [
      'Productos de IA a medida para los procesos de tu empresa.',
      'AI Brain, con tus documentos, procesos y conocimiento interno.',
      'Asistentes y agentes para atención al cliente, ventas o tareas internas.',
      'Automatizaciones con IA dentro de las herramientas que ya usas.',
      'Formación para que tu equipo trabaje con IA y sepa revisar lo que hace.',
      'Los primeros meses de asesoramiento y mantenimiento.',
    ],
    control:
      'La IA actúa solo dentro de las reglas que defines. Una persona revisa lo importante y queda registro de lo que hace.',
    faq: [
      {
        q: '¿Qué pasa si la IA se equivoca?',
        a: 'Las acciones con consecuencias pasan por una persona antes de ejecutarse, y cada respuesta enlaza el documento del que sale.',
      },
      { q: '¿Necesitamos saber de IA?', a: 'No. Formamos a tu equipo para que trabaje con IA y sepa revisar lo que hace, aunque empiece de cero.' },
    ],
  },
];

export const STEPS = [
  { name: 'Hablamos', text: 'Nos cuentas qué necesitas y cómo trabaja tu equipo.' },
  { name: 'Proponemos', text: 'Te enviamos alcance, plazos y presupuesto por escrito.' },
  { name: 'Construimos juntos', text: 'Ves el avance en cada fase y decides con nosotros.' },
  { name: 'Te acompañamos', text: 'Mantenimiento, soporte y mejoras cuando las necesites.' },
];

export const MAINTENANCE =
  'Los packs Build y AI incluyen los primeros meses de mantenimiento y soporte. Después sigue con una cuota mensual, si te encaja.';

export const SCOPE_LINE =
  'Cada empresa es distinta, así que te damos el alcance y el presupuesto por escrito antes de empezar.';

export const HOME_FAQ: Faq[] = [
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: 'Los precios son flexibles: dependen de tu empresa, del alcance del proyecto y del presupuesto que tengas. Te damos el alcance y el precio por escrito antes de empezar.',
  },
  {
    q: '¿Trabajáis en remoto?',
    a: 'Sí. El estudio está en Mallorca y trabajamos en remoto con empresas de cualquier país, en español o en inglés.',
  },
  {
    q: '¿Qué es AI Brain?',
    a: 'Es nuestro producto estrella: un sistema de IA que reúne los documentos, procesos y conocimiento de tu empresa, para que tu equipo encuentre la respuesta en segundos. Va dentro del Pack AI.',
  },
  {
    q: '¿Qué pasa cuando termina el proyecto?',
    a: 'En los packs Build y AI, los primeros meses de mantenimiento y soporte van incluidos. Después puedes seguir con una cuota mensual.',
  },
  {
    q: '¿De quién es lo que hacéis?',
    a: 'Tuyo. El código que escribimos para tu empresa es de tu empresa.',
  },
];
