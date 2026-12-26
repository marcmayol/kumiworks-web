export const SITE = {
  name: 'Kumi Works',
  url: 'https://kumiworks.dev',
  email: 'hola@kumiworks.dev',
  phone: '+34616369902',
  phoneLabel: '+34 616 369 902',
  github: 'https://github.com/marcmayol',
  linkedin: 'https://www.linkedin.com/in/marc-mayol-orell',
  personal: 'https://marcmayol.com',
  linkedinCompany: 'https://www.linkedin.com/company/kumiworks',
};

export const DESCRIPTION =
  'Webs, apps, herramientas internas y sistemas de IA para empresas de cualquier país. En remoto, con alcance y presupuesto por escrito antes de empezar.';

export type Faq = { q: string; a: string };

export type Pack = {
  slug: 'diagnosis' | 'build' | 'ai';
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
    slug: 'diagnosis',
    photoAlt: 'Una libreta abierta sobre una mesa blanca, con un lápiz, unas gafas, un móvil y un portátil',
    name: 'Pack Diagnóstico',
    title: 'Pack Diagnóstico: vemos qué necesita tu empresa y por dónde empezar',
    description:
      'Revisamos tu web, tu app, tus herramientas y cómo trabaja tu empresa, vemos qué necesitas y te damos un plan por escrito con lo que conviene hacer primero.',
    hook: 'Saber qué necesitas y por dónde empezar.',
    row: 'Revisamos lo que tengas (web, app, herramientas o forma de trabajar) y te decimos por escrito qué necesitas y qué conviene hacer primero.',
    intro:
      'No hace falta que tengas una web. Podemos revisar una app, un programa interno o cómo trabaja tu equipo, y también ayudarte a decidir qué necesitas si empiezas de cero.',
    forWho: 'Empresas que quieren mejorar su web, su app, sus herramientas o su forma de trabajar, y empresas que tienen un problema o una idea y no saben qué necesitan para resolverlo.',
    includesLabel: 'Qué incluye',
    includes: [
      'Una reunión para conocer tu negocio, lo que ya tienes y lo que quieres conseguir.',
      'Si tienes web, revisamos cómo funciona y su posicionamiento en Google.',
      'Si tienes una app, revisamos cómo funciona, qué falla y qué le falta.',
      'Revisión de tus herramientas y de las tareas que le quitan tiempo a tu equipo.',
      'Qué necesitas: una web, una app, un programa a medida, IA o aprovechar mejor lo que ya tienes.',
      'Un plan por fases, por escrito y sin jerga.',
      'Una sesión para explicártelo y resolver dudas.',
    ],
    faq: [
      { q: '¿Solo revisáis webs?', a: 'No. Revisamos webs, apps, programas internos y la forma de trabajar de tu empresa. En la primera reunión decidimos contigo qué hay que mirar.' },
      { q: '¿Y si todavía no tengo web ni app?', a: 'También te sirve. Nos cuentas qué quieres conseguir y te decimos qué necesitas y por dónde empezar.' },
      { q: '¿Me obliga a contrataros después?', a: 'No. El plan es tuyo y puedes ejecutarlo con quien quieras.' },
      { q: '¿Cuánto cuesta?', a: 'Depende de tu empresa, del alcance y de tu presupuesto. Te damos el precio cerrado antes de empezar.' },
      { q: '¿Cuánto tarda?', a: 'Depende de lo que haya que revisar. Te damos el plazo junto con el presupuesto.' },
    ],
  },
  {
    slug: 'build',
    photoAlt: 'Un escritorio con un ordenador junto a una ventana, en penumbra',
    name: 'Pack Build',
    title: 'Pack Build: webs, apps y software a medida para empresas',
    description:
      'Hacemos tu web, tu app o la herramienta que te falta, y la conectamos con lo que ya usas. Al terminar te enseñamos a manejarla.',
    hook: 'Construir o conectar lo que te falta.',
    row: 'Hacemos tu web, tu app o la herramienta que te falta, y la conectamos con lo que ya usas.',
    forWho: 'Empresas que necesitan una web o una app, o un programa hecho a su manera de trabajar.',
    includesLabel: 'Qué incluye',
    includes: [
      'Webs y WordPress que se ven bien en el móvil y están preparadas para Google.',
      'Apps para Android e iOS.',
      'Herramientas internas: CRM, paneles o gestión de pedidos.',
      'Conexión con lo que ya usas: tu ERP, tu CRM o tus hojas de cálculo.',
      'Pasar sistemas antiguos a uno actual.',
      'Formación para que lo manejes tú.',
      'Los primeros meses de mantenimiento y soporte.',
    ],
    faq: [
      {
        q: '¿Web a medida o WordPress?',
        a: 'WordPress si vas a publicar a menudo y quieres editarla tú. A medida si quieres más velocidad y un diseño propio.',
      },
      { q: '¿Tenemos que dejar las herramientas que usamos?', a: 'No. Conectamos lo nuevo con lo que ya tenéis.' },
      { q: '¿De quién es el código?', a: 'Vuestro. El código que escribimos para tu empresa es de tu empresa.' },
      { q: '¿Qué pasa cuando acaban los meses de soporte?', a: 'Sigues con una cuota mensual o te quedas el código y lo lleváis vosotros.' },
    ],
  },
  {
    slug: 'ai',
    photoAlt: 'Un portátil y una taza de café sobre una mesa de madera clara, vistos desde arriba',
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
  { name: 'Nos conocemos', text: 'Nos cuentas qué necesitas y lo vemos contigo.' },
  { name: 'Te proponemos', text: 'Alcance, plazos y presupuesto por escrito.' },
  { name: 'Desarrollamos', text: 'Fases cortas, con la IA revisada por una persona.' },
  { name: 'Te enseñamos lo que hemos hecho', text: 'Lo pruebas en cada fase y decides con nosotros.' },
  { name: 'Lo ponemos en marcha', text: 'Lo publicamos y formamos a tu equipo.' },
  { name: 'Seguimos contigo', text: 'Mantenimiento, soporte y mejoras cuando las necesites.' },
];

export const MAINTENANCE =
  'Los packs Build y AI incluyen los primeros meses de mantenimiento y soporte. Después sigue con una cuota mensual, si te encaja.';

export const SCOPE_LINE =
  'Cada empresa es distinta, así que te damos el alcance y el presupuesto por escrito antes de empezar.';

export const HOME_FAQ: Faq[] = [
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: 'Los precios son flexibles y dependen de tu empresa, del alcance del proyecto y del presupuesto que tengas. Te damos el alcance y el precio por escrito antes de empezar.',
  },
  {
    q: '¿Trabajáis en remoto?',
    a: 'Sí. El estudio está en Mallorca y trabajamos en remoto con empresas de cualquier país. Si tu negocio está en Baleares, también podemos ir a verte.',
  },
  {
    q: '¿Qué es AI Brain?',
    a: 'Es nuestro producto estrella, un sistema de IA que reúne los documentos, procesos y conocimiento de tu empresa, para que tu equipo encuentre la respuesta en segundos. Va dentro del Pack AI.',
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

export type Work = { tag: string; title: string; text: string; href?: string };

export const BUILT = {
  title: 'Lo que hemos construido.',
  intro: 'Una selección de nuestra trayectoria y de proyectos propios.',
  items: [
    { tag: 'IA aplicada', title: 'Asistente con varios modelos de IA', text: 'Para clientes de Alemania, Austria y Suiza: responde en su idioma, en tiempo real, y cambia de modelo si uno falla.' },
    { tag: 'IA aplicada', title: 'Automatizaciones con IA generativa', text: 'Proyectos para clientes de una gran consultora, como responsable técnico.' },
    { tag: 'IA aplicada', title: 'Productos de IA para empresas', text: 'Herramientas de IA generativa para uso interno y para clientes, de la idea a producción.' },
    { tag: 'Comercio electrónico', title: 'De la exportación a la venta online', text: 'Un laboratorio de cosmética empezó a vender por internet, con tiendas en WordPress y PrestaShop.' },
    { tag: 'Turismo', title: 'Medición para una cadena hotelera', text: 'Etiquetado y analítica de las webs de reserva de una cadena hotelera internacional.' },
    { tag: 'Analítica', title: 'Datos fiables en webs y apps', text: 'GA4, Firebase y Tag Manager implantados a la medida de cada negocio, con los datos validados.' },
    { tag: 'Producto', title: 'Paneles para decidir', text: 'Medición de plataformas web y paneles en Looker Studio para marketing, diseño y producto.' },
    { tag: 'Software libre', title: 'Omoikane', text: 'Memoria a largo plazo para agentes de código. Un binario en Rust y un fichero SQLite, sin servidor.', href: '/software-libre/omoikane' },
    { tag: 'Herramientas', title: 'drac-plugins', text: 'Plugins para Claude Code que se instalan con un comando: memoria, voz, SEO para agentes y más.', href: 'https://github.com/marcmayol/drac-plugins' },
  ] as Work[],
};

export type App = { name: string; tag: string; text: string; points: string[]; image: string; imageAlt: string; play: string; post: string };

export const APPS = {
  title: 'Nuestras apps gratuitas.',
  intro: 'Dos apps para Android que hemos diseñado, programado y publicado en Google Play. Son gratis, sin anuncios y sin cuentas. Instálalas y verás cómo trabajamos.',
  playLabel: 'Descargar en Google Play',
  postLabel: 'Leer el artículo',
  items: [
    {
      name: 'Crónicas del Apetito',
      tag: 'Diario de comidas',
      text: 'Un diario de comidas que te pregunta a ti: eliges las horas y cada cuánto, y anotas desde el propio aviso, sin abrir la app.',
      points: ['Comidas, caminatas, ánimo y gimnasio, y cada uno se activa por separado.', 'Tu diario por día, semana o mes, y en PDF o imagen para compartirlo.', 'Sin cuenta ni servidor: todo se queda en tu móvil.'],
      image: 'app-cronicas-es',
      imageAlt: 'Vista semanal de Crónicas del Apetito, con las comidas, los minutos andados y las notas de cada día',
      play: 'https://play.google.com/store/apps/details?id=com.marcm.cronicasapetito.play&hl=es',
      post: '/blog/cronicas-del-apetito',
    },
    {
      name: 'Building My Future',
      tag: 'Gimnasio',
      text: 'Te guía la rutina mientras entrenas, apunta tus pesos y series, y te dice cuándo subir el peso y por qué.',
      points: ['El descanso avisa aunque tengas la pantalla apagada.', 'Un reto de 100 días y once rutinas más, o la tuya.', 'Funciona con Wear OS y Health Connect, sin cuentas ni anuncios.'],
      image: 'app-bmf',
      imageAlt: 'Pantalla de inicio de Building My Future con el día 27 del plan de 100 días',
      play: 'https://play.google.com/store/apps/details?id=com.marcmayol.buildingmyfuture&hl=es',
      post: '/blog/building-my-future',
    },
  ] as App[],
};

export type Area = { name: string; text: string; list: string[] };

export const SERVICES = {
  areasTitle: 'Qué hacemos.',
  areas: [
    {
      name: 'Inteligencia artificial',
      text: 'Asistentes y agentes que trabajan con los documentos y las herramientas de tu empresa, dentro de las reglas que pones tú. Usamos modelos de OpenAI, Anthropic y Google, y elegimos el que mejor encaja con cada tarea.',
      list: [
        'AI Brain, que responde con los documentos de tu empresa.',
        'Agentes que consultan y actualizan tus herramientas.',
        'Automatizaciones que leen correos, formularios o PDF.',
        'Formación para que tu equipo trabaje con IA.',
      ],
    },
    {
      name: 'Webs y tiendas online',
      text: 'Webs a medida o en WordPress, y tiendas online, rápidas en el móvil y preparadas para Google.',
      list: ['Webs de empresa y páginas de campaña.', 'Tiendas online en PrestaShop o WordPress.', 'SEO técnico y textos que se entienden.', 'Formación para que publiques tú.'],
    },
    {
      name: 'Apps y software a medida',
      text: 'Apps para Android e iOS y herramientas internas hechas para tu forma de trabajar, conectadas con lo que ya usas.',
      list: ['Apps móviles.', 'CRM y paneles de gestión.', 'Conexión con tu ERP, tus APIs o tus hojas de cálculo.', 'Migración de sistemas antiguos.'],
    },
    {
      name: 'Analítica y datos',
      text: 'Medimos lo que pasa en tu web y en tu app para que decidas con datos. A esto nos dedicamos desde mucho antes de la IA.',
      list: ['GA4, Google Tag Manager y Firebase.', 'Paneles en Looker Studio.', 'Revisión de la calidad de los datos.'],
    },
  ] as Area[],
  techTitle: 'Con qué trabajamos.',
  techIntro: 'Las herramientas que usamos en el día a día. Elegimos en cada proyecto lo que mejor encaja con lo que ya tienes.',
  tech: [
    { name: 'IA', items: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'OpenAI', 'Claude', 'Gemini', 'Azure Foundry', 'Hugging Face'] },
    { name: 'Automatización y nube', items: ['n8n', 'Power Automate', 'Azure', 'AWS'] },
    { name: 'Voz y vídeo', items: ['ElevenLabs', 'HeyGen'] },
    { name: 'Web', items: ['Astro', 'WordPress', 'PrestaShop', 'PHP', 'JavaScript'] },
    { name: 'Apps', items: ['Kotlin', 'Kotlin Multiplatform', 'Android', 'iOS'] },
    { name: 'Datos', items: ['GA4', 'Google Tag Manager', 'Firebase', 'Looker Studio', 'Power BI'] },
  ],
  promisesTitle: 'En todos los proyectos.',
  promises: [
    { name: 'Alcance y precio por escrito', text: 'Antes de empezar sabes qué entra, qué queda fuera, cuánto cuesta y cuánto tarda.' },
    { name: 'Hablas con quien lo hace', text: 'La persona de la primera reunión es la que diseña y programa, sin comerciales por medio.' },
    { name: 'El código es tuyo', text: 'Lo que hacemos para tu empresa es de tu empresa. Si un día cambias de proveedor, te lo llevas.' },
    { name: 'Avances en cada fase', text: 'Trabajamos en fases cortas y al final de cada una ves algo que funciona.' },
    { name: 'IA con reglas', text: 'La IA actúa dentro de las reglas que pones tú, y lo importante pasa por una persona.' },
    { name: 'Seguimos después', text: 'Los primeros meses de mantenimiento y soporte van incluidos. Después, una cuota mensual si te encaja.' },
  ],
};
