export const SITE = {
  name: 'Kumi Works',
  url: 'https://kumiworks.dev',
  email: 'hola@kumiworks.dev',
  github: 'https://github.com/marcmayol',
  linkedin: 'https://www.linkedin.com/in/marc-mayol-orell',
};

export const DESCRIPTION =
  'Webs, apps, herramientas internas y sistemas de IA para empresas. En remoto, en español o en inglés, con alcance y presupuesto por escrito antes de empezar.';

export type Faq = { q: string; a: string };

export type Pack = {
  slug: 'insight' | 'launch' | 'build' | 'ai';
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
    photoAlt: 'Un microscopio antiguo de latón sobre fondo negro',
    name: 'Pack Insight',
    title: 'Pack Insight: diagnóstico tecnológico y plan de IA para tu empresa',
    description:
      'Analizamos cómo trabaja tu empresa y te entregamos por escrito un plan por fases con las mejoras de tecnología e IA que más tiempo te ahorran.',
    hook: 'Saber dónde invertir antes de gastar.',
    row: 'Revisamos cómo trabaja tu empresa y te damos un plan por fases, por escrito, con lo que conviene automatizar primero.',
    forWho: 'Empresas que notan que pierden horas en tareas repetidas y no saben por dónde empezar.',
    includesLabel: 'Qué incluye',
    includes: [
      'Una reunión inicial para entender tu negocio y lo que quieres conseguir.',
      'Revisión de tus herramientas, procesos y datos.',
      'Las tareas que se pueden automatizar, con IA o sin ella.',
      'Un plan por fases, ordenado por impacto, por escrito.',
      'Una sesión final para explicarte el plan y resolver dudas.',
    ],
    faq: [
      { q: '¿Me obliga a contrataros después?', a: 'No. El plan es tuyo y puedes ejecutarlo con quien quieras.' },
      { q: '¿Cuánto cuesta?', a: 'Los precios son flexibles: dependen de tu empresa, del alcance y del presupuesto que tengas. Te damos el precio cerrado y por escrito antes de empezar.' },
      { q: '¿Cuánto tarda?', a: 'Depende de la empresa y de lo que haya que revisar. Te damos el plazo por escrito junto con el presupuesto.' },
    ],
  },
  {
    slug: 'launch',
    photoAlt: 'Una mano sujeta un móvil sobre una libreta, con un portátil abierto al lado',
    name: 'Pack Launch',
    title: 'Pack Launch: diseño web, WordPress y apps para empresas',
    description:
      'Webs a medida, WordPress y apps sencillas para Android e iOS. Rápidas, adaptadas al móvil, con SEO básico y formación para que las gestiones tú.',
    hook: 'Una web o una app que puedes gestionar tú.',
    row: 'Tu web, tu WordPress o una app sencilla para Android e iOS, con SEO básico y formación para que la gestiones tú.',
    forWho: 'Negocios que necesitan su primera web o app, o renovar la que tienen.',
    includesLabel: 'Qué incluye',
    includes: [
      'Diseño a medida con tu marca.',
      'Web adaptada al móvil, o app para Android e iOS.',
      'SEO básico para que te encuentren en Google.',
      'Formulario de contacto, textos legales y analítica.',
      'Formación para que cambies tú los contenidos.',
      'Los primeros meses de mantenimiento y soporte.',
    ],
    faq: [
      {
        q: '¿Web a medida o WordPress?',
        a: 'WordPress si vas a publicar a menudo y quieres editarlo tú. A medida si buscas velocidad y un diseño que no se parezca a otro.',
      },
      { q: '¿Podré cambiar los textos yo?', a: 'Sí. Te enseñamos a hacerlo en la formación.' },
      {
        q: '¿Qué pasa cuando acaban los meses de soporte?',
        a: 'Sigues con una cuota mensual de mantenimiento, o te quedas la web y la llevas tú.',
      },
    ],
  },
  {
    slug: 'build',
    photoAlt: 'Cables de red azules y grises conectados a un switch',
    name: 'Pack Build',
    title: 'Pack Build: desarrollo de software a medida para empresas',
    description:
      'Herramientas internas, CRM, paneles de gestión y apps a medida, conectados con tu ERP, tus APIs u hojas de cálculo.',
    hook: 'Herramientas a medida que se conectan con lo que ya usas.',
    row: 'Herramientas internas, CRM, paneles y apps a medida, conectados con lo que ya usa tu empresa.',
    forWho: 'Empresas con procesos propios que ninguna herramienta genérica resuelve bien.',
    includesLabel: 'Qué incluye',
    includes: [
      'Análisis de requisitos y diseño de la solución.',
      'Desarrollo de la web, la app o la herramienta interna.',
      'Conexión con lo que ya usa tu empresa: APIs, CRM, ERP u hojas de cálculo.',
      'Automatización de tareas repetidas.',
      'Pruebas, puesta en marcha y formación al equipo.',
      'Los primeros meses de mantenimiento y soporte.',
    ],
    faq: [
      { q: '¿Tenemos que dejar las herramientas que usamos?', a: 'No. Conectamos lo nuevo con lo que ya tenéis.' },
      { q: '¿De quién es el código?', a: 'Vuestro. El código que escribimos para tu empresa es de tu empresa.' },
      {
        q: '¿Cómo sé cómo va el proyecto?',
        a: 'Te enseñamos el avance al final de cada fase y decides con nosotros el siguiente paso.',
      },
    ],
  },
  {
    slug: 'ai',
    photoAlt: 'Un chip gráfico de Nvidia sobre su placa, en blanco y negro',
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
  'Cada pack incluye los primeros meses de mantenimiento y soporte. Después sigue con una cuota mensual, si te encaja.';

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
    a: 'En los packs Launch, Build y AI, los primeros meses de mantenimiento y soporte van incluidos. Después puedes seguir con una cuota mensual.',
  },
  {
    q: '¿De quién es lo que hacéis?',
    a: 'Tuyo. El código que escribimos para tu empresa es de tu empresa.',
  },
];
