import { MAINTENANCE } from './site';

export type Section = { h: string; p?: string[]; list?: string[] };

export const METHOD = {
  title: 'Cómo trabajamos: método, uso de la IA y soporte después de la entrega',
  description:
    'Los cuatro pasos de cada proyecto de Kumi Works, cómo usamos la IA con reglas y supervisión humana, y qué pasa después de entregar.',
  hook: 'Sabes qué vas a recibir, cuánto cuesta y cómo va en cada momento.',
  steps: [
    {
      name: 'Hablamos',
      text: 'Una primera reunión para entender tu negocio, cómo trabaja tu equipo y qué quieres conseguir.',
    },
    {
      name: 'Proponemos',
      text: 'Te enviamos por escrito el alcance, las fases, los plazos y el presupuesto cerrado. También lo que queda fuera. No empezamos hasta que lo apruebas.',
    },
    {
      name: 'Construimos juntos',
      text: 'Trabajamos por fases cortas. Al final de cada una te enseñamos lo que funciona y decides con nosotros el siguiente paso. Si algo cambia por el camino, lo hablamos antes de tocar el presupuesto.',
    },
    {
      name: 'Te acompañamos',
      text: 'Ponemos en marcha lo que hemos hecho, formamos a tu equipo y seguimos ahí para el mantenimiento, el soporte y las mejoras.',
    },
  ],
  ai: [
    'Usamos IA para escribir código, revisarlo y probarlo más rápido. Una persona revisa todo lo que produce antes de que llegue a tu empresa.',
    'Cuando montamos IA para tu empresa, tú pones las reglas: qué documentos usa, qué puede hacer y qué tiene que consultar antes. Las acciones con consecuencias pasan por una persona y queda registro de lo que hace.',
    'Te decimos qué parte de cada entrega hace la IA y cuál hacemos nosotros.',
  ],
  after: [
    MAINTENANCE,
    'Las mejoras que pidas después también te las presupuestamos por escrito antes de hacerlas.',
    'El código que escribimos para tu empresa es de tu empresa. Si un día quieres seguir con otra persona, te lo llevas.',
  ],
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  lead: string;
  sections: Section[];
  cta: { text: string; href: string; label: string };
};

export const POSTS: Post[] = [
  {
    slug: 'cerebro-de-empresa',
    title: 'Qué es un cerebro de empresa y cuándo le compensa a una pyme',
    description:
      'Un cerebro de empresa es un sistema de IA que responde con los documentos de tu empresa. Qué es, en qué se diferencia de ChatGPT y cuándo vale la pena montarlo.',
    published: '2026-12-07',
    updated: '2026-12-07',
    lead: 'Un cerebro de empresa es un sistema de IA que responde a las preguntas de tu equipo con los documentos de tu empresa: manuales, procedimientos, tarifas, contratos y respuestas que ya se han dado a clientes. Cada respuesta enlaza el documento del que sale, para que cualquiera pueda comprobarla.',
    sections: [
      {
        h: 'En qué se diferencia de ChatGPT',
        p: [
          'ChatGPT responde con lo que aprendió de internet. No conoce tus tarifas, tu procedimiento de devoluciones ni lo que acordaste con un proveedor el año pasado.',
          'Un cerebro de empresa busca primero en tus documentos y responde solo con lo que encuentra ahí. Si no encuentra nada, dice que no lo sabe en lugar de inventarlo.',
        ],
      },
      {
        h: 'Cuándo compensa',
        p: ['Suele compensar cuando pasa alguna de estas cosas:'],
        list: [
          'Las mismas preguntas llegan una y otra vez a la misma persona.',
          'La información está repartida entre carpetas compartidas, correos y la cabeza de alguien.',
          'Una persona nueva tarda semanas en saber dónde está cada cosa.',
          'Para contestar a un cliente hay que abrir varios documentos.',
        ],
      },
      {
        h: 'Cuándo no compensa todavía',
        p: [
          'Si la empresa tiene pocos documentos y todo el mundo sabe dónde están, un buscador y unas carpetas ordenadas bastan.',
          'Si los procesos no están escritos en ningún sitio, la IA no tiene de dónde sacar las respuestas. Antes hay que escribirlos. Eso es lo primero que revisamos en el Pack Insight.',
        ],
      },
      {
        h: 'Qué hace falta para montarlo',
        list: [
          'Elegir los documentos que entran y los que se quedan fuera.',
          'Decidir quién puede ver qué. Un comercial no necesita las nóminas.',
          'Ponerlo donde ya trabaja el equipo: el correo, el chat o la intranet.',
          'Que una persona revise las respuestas las primeras semanas y corrija los documentos que fallan.',
        ],
      },
      {
        h: 'Con control',
        p: [
          'La IA actúa solo dentro de las reglas que defines. Si además de responder tiene que hacer algo, como enviar un correo o cambiar un pedido, una persona lo aprueba antes y queda registro.',
        ],
      },
    ],
    cta: { text: 'El cerebro de empresa es la pieza principal del Pack AI.', href: '/servicios/ai', label: 'Ver el Pack AI' },
  },
  {
    slug: 'diagnostico-antes-de-ia',
    title: 'Antes de meter IA en tu empresa: por qué empezar por un diagnóstico',
    description:
      'Comprar una herramienta de IA y buscar después dónde usarla sale caro. Cómo detectar qué tareas automatizar primero, con IA o sin ella.',
    published: '2026-12-07',
    updated: '2026-12-07',
    lead: 'Muchas empresas empiezan con la IA al revés: contratan una herramienta y luego buscan dónde usarla. Al cabo de unos meses pagan licencias que casi nadie abre. Sale más barato empezar por las tareas.',
    sections: [
      {
        h: 'Apunta las tareas repetidas',
        p: [
          'Durante una semana, pide a tu equipo que apunte lo que hace más de una vez: copiar datos de un correo a una hoja de cálculo, contestar las mismas preguntas, preparar el mismo informe cada lunes.',
          'Para cada tarea, anota tres cosas: cuánto tiempo lleva, cuántas veces se hace y qué pasa si sale mal.',
        ],
      },
      {
        h: 'No todo necesita IA',
        p: [
          'Pasar los datos de un formulario a una hoja de cálculo se automatiza sin IA. Es más barato y falla menos.',
          'La IA sirve cuando hay que entender texto: leer un correo y saber qué pide el cliente, encontrar una cláusula en un contrato o resumir una reunión.',
        ],
      },
      {
        h: 'Ordena por impacto',
        p: [
          'Empieza por lo que más horas ahorra con menos riesgo. Una tarea que se hace cien veces al mes y que, si sale mal, se corrige en un minuto es mejor candidata que una que se hace una vez al año y cuesta dinero si falla.',
        ],
      },
      {
        h: 'Qué te entregamos en el Pack Insight',
        list: [
          'Una reunión inicial para entender tu negocio y lo que quieres conseguir.',
          'La revisión de tus herramientas, procesos y datos.',
          'Las tareas que se pueden automatizar, con IA o sin ella.',
          'Un plan por fases, ordenado por impacto y por escrito.',
          'Una sesión final para explicarte el plan y resolver dudas.',
        ],
        p: ['El plan es tuyo y puedes ejecutarlo con quien quieras.'],
      },
    ],
    cta: { text: 'Si quieres el diagnóstico hecho por nosotros:', href: '/servicios/insight', label: 'Ver el Pack Insight' },
  },
  {
    slug: 'preguntas-antes-de-encargar-una-web',
    title: 'Siete preguntas antes de encargar una web o una app',
    description:
      'Qué preguntar a una agencia o a un desarrollador antes de encargar una web o una app: propiedad del código, presupuesto, mantenimiento, SEO y formación.',
    published: '2026-12-07',
    updated: '2026-12-07',
    lead: 'Encargar una web o una app sin preguntar lo importante suele acabar en sorpresas: un dominio a nombre de otro, una web que no puedes tocar o una factura de mantenimiento que nadie mencionó. Estas son las preguntas que conviene hacer antes de firmar.',
    sections: [
      {
        h: '1. ¿De quién serán el código y el dominio?',
        p: [
          'Tuyos. El dominio debe estar registrado a nombre de tu empresa, y el código, entregado o en un repositorio al que tengas acceso. Si un día cambias de proveedor, te los llevas.',
        ],
      },
      {
        h: '2. ¿Qué incluye el presupuesto y qué no?',
        p: [
          'Pide el alcance por escrito: qué páginas o pantallas, qué funciones, qué plazos y qué queda fuera. Lo que no está escrito suele acabar en discusión.',
        ],
      },
      {
        h: '3. ¿Qué pasa cuando se entrega?',
        p: [
          'Una web o una app necesita actualizaciones, copias de seguridad y arreglos. Pregunta si hay mantenimiento incluido, cuánto dura y cuánto cuesta después.',
        ],
      },
      {
        h: '4. ¿Podré cambiar los textos yo?',
        p: [
          'Si vas a publicar a menudo, necesitas poder hacerlo sin llamar a nadie. Pregunta si incluye formación y qué partes podrás editar.',
        ],
      },
      {
        h: '5. ¿WordPress o a medida?',
        p: [
          'WordPress si vas a publicar a menudo y quieres editarlo tú. A medida si buscas velocidad y un diseño que no se parezca a otro. Quien te lo haga debería explicarte por qué te recomienda una u otra.',
        ],
      },
      {
        h: '6. ¿Saldrá en Google?',
        p: [
          'Nadie puede prometerte el primer puesto. Lo que sí deben entregarte es lo básico bien hecho: títulos y descripciones en cada página, una web rápida y adaptada al móvil, un mapa del sitio y el alta en Google Search Console.',
        ],
      },
      {
        h: '7. ¿Cómo veré el avance?',
        p: [
          'Pregunta cada cuánto vas a ver algo funcionando. Trabajar por fases y revisar al final de cada una evita descubrir los problemas el día de la entrega.',
        ],
      },
    ],
    cta: { text: 'En el Pack Launch todo esto va por escrito.', href: '/servicios/launch', label: 'Ver el Pack Launch' },
  },
];

export const postMd = (p: Post, base: string) =>
  [
    `# ${p.title}`,
    '',
    `Por Marc Mayol. Publicado el ${p.published}.`,
    '',
    p.lead,
    '',
    ...p.sections.flatMap((s) => [
      `## ${s.h}`,
      '',
      ...(s.p ?? []).flatMap((x) => [x, '']),
      ...(s.list ? [...s.list.map((x) => `- ${x}`), ''] : []),
    ]),
    `${p.cta.text} ${base}${p.cta.href}`,
    '',
  ].join('\n');
