import { MAINTENANCE, type Faq } from './site';

export type Section = { h: string; p?: string[]; list?: string[] };

export const METHOD = {
  title: 'Cómo trabajamos: método, uso de la IA y soporte',
  description:
    'Los seis pasos de cada proyecto de Kumi Works, cómo usamos la IA con reglas y supervisión humana, y qué pasa después de entregar.',
  hook: 'Sabes qué vas a recibir, cuánto cuesta y cómo va en cada momento.',
  steps: [
    {
      name: 'Nos conocemos',
      text: 'Nos sentamos contigo para entender tu negocio, cómo trabaja tu equipo y qué te hace falta. Miramos tus herramientas y tus procesos a tu lado.',
    },
    {
      name: 'Te proponemos',
      text: 'Te mandamos por escrito el alcance, las fases, los plazos y el presupuesto cerrado, y también lo que queda fuera. No empezamos hasta que lo apruebas.',
    },
    {
      name: 'Desarrollamos',
      text: 'Trabajamos por fases cortas. La IA nos ayuda a escribir y probar el código más rápido, y una persona revisa todo lo que hace.',
    },
    {
      name: 'Te enseñamos lo que hemos hecho',
      text: 'Al final de cada fase ves algo que funciona, lo pruebas y nos dices qué cambiar. El siguiente paso lo decidimos juntos, y si algo cambia, lo hablamos antes de tocar el presupuesto.',
    },
    {
      name: 'Lo ponemos en marcha',
      text: 'Publicamos tu web, tu app o tu sistema de IA con tus datos reales, y formamos a tu equipo para que lo use desde el primer día.',
    },
    {
      name: 'Seguimos contigo',
      text: 'Los primeros meses de mantenimiento y soporte van incluidos. Después seguimos con una cuota mensual si te encaja, y cada mejora te la presupuestamos por escrito antes de hacerla.',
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
  image: string;
  imageAlt: string;
  summary: string[];
  sections: Section[];
  faq: Faq[];
  cta: { text: string; href: string; label: string };
  /** Enlace a la tienda, para los artículos de nuestras apps. */
  app?: { href: string; label: string };
};

export const POSTS: Post[] = [
  {
    slug: 'cronicas-del-apetito',
    title: 'Crónicas del Apetito: un diario de comidas que te pregunta',
    description:
      'Crónicas del Apetito es nuestra app gratuita para Android: un diario de comidas con recordatorios que se contestan desde el propio aviso. Qué hace, qué no hace y cómo la hicimos.',
    image: 'cronicas',
    imageAlt: 'Tres pantallas de Crónicas del Apetito: un aviso, el diario del día y la vista semanal',
    summary: [
      'Crónicas del Apetito es un diario de comidas para Android, gratis y sin anuncios, publicado en Google Play.',
      'En vez de esperar a que te acuerdes, te pregunta a las horas que eliges, y contestas desde el propio aviso.',
      'Lleva comidas, caminatas, estado de ánimo y gimnasio, y lo exporta a PDF o imagen.',
      'No tiene cuenta ni servidor: lo que anotas se queda en tu móvil.',
    ],
    published: '2026-12-09',
    updated: '2026-12-09',
    lead: 'Apuntar lo que comes funciona, pero cuesta acordarse de apuntarlo. Crónicas del Apetito le da la vuelta: la app te pregunta a las horas que eliges y tú contestas desde el propio aviso, sin abrir nada. La hemos diseñado, programado y publicado nosotros, y es gratis en Google Play.',
    app: { href: 'https://play.google.com/store/apps/details?id=com.marcm.cronicasapetito.play&hl=es', label: 'Descargar en Google Play' },
    sections: [
      {
        h: 'Cómo funciona',
        p: [
          'Eliges a qué hora empiezan los recordatorios, a qué hora terminan y cada cuánto llegan, desde cada media hora hasta cada seis horas. Cuando llega el aviso, tocas «Sí» y escribes lo que has comido, o tocas «No» y ya está.',
          'Un botón de «me voy a dormir» calla los avisos hasta la mañana siguiente. El del gimnasio va aparte, con su hora, sus días y un tope de veces por semana.',
        ],
      },
      {
        h: 'Qué puedes anotar',
        p: ['Hay cuatro tipos de registro, y cada uno se activa o se apaga por separado:'],
        list: [
          'Comida: lo que has comido y cuánto, con foto del plato si quieres.',
          'Caminatas: los minutos que has andado.',
          'Estado de ánimo: cómo te sientes, cuando quieras apuntarlo.',
          'Gimnasio: si has ido y cuántas veces por semana.',
        ],
      },
      {
        h: 'Para enseñarlo, no solo para guardarlo',
        p: [
          'Ves tu diario por día, por semana o por mes, y lo filtras por fechas. Lo que tienes en pantalla se comparte como imagen o como PDF, listo para mandarlo o imprimirlo, y cada tipo de registro lleva un símbolo además de su color para que se entienda también en blanco y negro.',
        ],
      },
      {
        h: 'Tus datos se quedan en tu móvil',
        p: [
          'No hay cuenta, ni registro, ni servidor. La versión de Google Play ni siquiera pide permiso de internet. Para cambiar de móvil, la app guarda una copia de seguridad en un archivo que eliges tú, y la recuperas desde ese archivo.',
        ],
      },
      {
        h: 'Lo que no hace',
        p: ['No cuenta calorías, no te dice qué comer, no puntúa lo que anotas y no da consejos. Solo se acuerda de preguntarte.'],
      },
      {
        h: 'Cómo la hicimos',
        p: [
          'Es una app nativa de Android, escrita en Kotlin con Jetpack Compose y Material 3. Está en español y en inglés, tiene tema claro y oscuro, y funciona sin conexión.',
          'Antes de publicarla, un grupo de testers la probó dos semanas en sus móviles. Con sus informes cambiamos la ficha y varias pantallas, y en septiembre de 2026 llegó a producción en Google Play. Con las apps de nuestros clientes seguimos el mismo camino: fases cortas, pruebas en móviles reales y publicación en la tienda.',
        ],
      },
    ],
    faq: [
      { q: '¿Crónicas del Apetito es gratis?', a: 'Sí. No tiene anuncios ni compras dentro de la app.' },
      { q: '¿Dónde se guardan mis datos?', a: 'En tu móvil. La app no tiene servidor y la versión de Google Play no pide permiso de internet.' },
      { q: '¿Podéis hacer una app así para mi empresa?', a: 'Sí. Hacemos apps a medida para Android e iOS dentro del Pack Build.' },
    ],
    cta: { text: 'Si quieres una app para tu empresa, la hacemos con el Pack Build.', href: '/servicios/build', label: 'Ver el Pack Build' },
  },
  {
    slug: 'building-my-future',
    title: 'Building My Future: la app de gimnasio que te dice cuándo subir el peso',
    description:
      'Building My Future es nuestra app gratuita de gimnasio para Android: te guía la rutina, apunta tus pesos y series, y te dice cuándo subir el peso. Qué hace y cómo la hicimos.',
    image: 'bmf',
    imageAlt: 'Tres pantallas de Building My Future: el día del plan, una serie en curso y las estadísticas',
    summary: [
      'Building My Future es una app de gimnasio para Android, gratis y sin anuncios, publicada en Google Play.',
      'Te guía la sesión mientras entrenas, con descansos que avisan aunque tengas la pantalla apagada.',
      'Te propone subir el peso cuando cierras las series por encima del rango, y bajarlo si llevas tres sesiones atascado.',
      'Funciona sin cuenta, sin servidor y sin conexión, y se conecta con Wear OS y Health Connect.',
    ],
    published: '2026-12-09',
    updated: '2026-12-09',
    lead: 'Building My Future es un entrenador de gimnasio en el bolsillo: te guía la rutina mientras entrenas, apunta tus pesos y series, y te dice cuándo subir el peso y por qué. La hemos diseñado, programado y publicado nosotros, y es gratis en Google Play.',
    app: { href: 'https://play.google.com/store/apps/details?id=com.marcmayol.buildingmyfuture&hl=es', label: 'Descargar en Google Play' },
    sections: [
      {
        h: 'Te guía mientras entrenas',
        list: [
          'El descanso suena y vibra aunque el móvil esté en el bolsillo, y la cuenta atrás se ve en la pantalla de bloqueo.',
          'Cada serie trae su peso y sus repeticiones desde el plan: solo las cambias el día que no salen.',
          'En las superseries y los circuitos, los ejercicios van seguidos y el descanso llega al acabar la vuelta.',
          'Si una máquina está ocupada, mandas ese ejercicio al final y sigues con el siguiente.',
        ],
      },
      {
        h: 'Cuándo subir el peso, y cuándo bajarlo',
        p: [
          'Cuando cierras todas las series por encima del rango, la app te propone más carga, con el salto que de verdad tiene la máquina, y te escribe el motivo.',
          'Si llevas tres sesiones atascado en un ejercicio, te propone bajar un 10 % para volver a subir desde ahí. Las series de calentamiento se apuntan, pero no cuentan.',
        ],
      },
      {
        h: 'Tu registro, sin escribirlo',
        list: [
          'Cada sesión queda guardada serie a serie, con sus pesos y repeticiones.',
          'Un mapa muscular te enseña cuánto ha trabajado cada músculo esta semana.',
          'La fuerza estimada (1RM) compara series distintas: 40 kg × 12 y 50 kg × 5 son casi el mismo esfuerzo.',
          'Rachas, récords, kilos movidos y un mapa de calor de tu constancia.',
        ],
      },
      {
        h: 'El plan es tuyo',
        p: [
          'Trae un reto de 100 días y once rutinas más: fuerza, hipertrofia, cuerpo entero, torso y pierna, y en casa. También puedes crear tu rutina dentro de la app o importarla en Markdown o JSON. Cada plan guarda su progreso por separado.',
        ],
      },
      {
        h: 'En el reloj y en Health Connect',
        p: [
          'Con Wear OS marcas la serie desde el reloj, con el móvil en la taquilla. Cada entreno se guarda en Health Connect con su duración y el detalle de ejercicios y pesos.',
        ],
      },
      {
        h: 'Tus datos son tuyos',
        p: [
          'No hay cuentas, servidor, anuncios ni analítica, y la versión de Google Play no pide permiso de internet. La copia de seguridad es un archivo que guardas donde quieras y restauras en otro móvil.',
        ],
      },
      {
        h: 'Cómo la hicimos',
        p: [
          'Es una app nativa de Android, escrita en Kotlin con Jetpack Compose, con su propia versión para el reloj. En Google Play, la del móvil y la del reloj se publican por separado.',
          'Antes de llegar a producción, un grupo de testers la probó en sus móviles y con sus informes cambiamos la ficha y varias pantallas. Con las apps de nuestros clientes seguimos el mismo camino: fases cortas, pruebas en móviles reales y publicación en la tienda.',
        ],
      },
    ],
    faq: [
      { q: '¿Building My Future es gratis?', a: 'Sí. No tiene anuncios ni compras dentro de la app.' },
      { q: '¿Sirve si empiezo de cero?', a: 'Sí. El reto de 100 días te lleva paso a paso. Si ya entrenas, puedes usar solo el registro de pesas.' },
      { q: '¿Podéis hacer una app así para mi empresa?', a: 'Sí. Hacemos apps a medida para Android e iOS dentro del Pack Build.' },
    ],
    cta: { text: 'Si quieres una app para tu empresa, la hacemos con el Pack Build.', href: '/servicios/build', label: 'Ver el Pack Build' },
  },
  {
    slug: 'ai-brain',
    title: 'IA con los documentos de tu empresa: qué es AI Brain',
    description:
      'Un asistente de IA que responde con los manuales, las tarifas y los procedimientos de tu empresa, y enseña de dónde saca cada respuesta. Qué es AI Brain y cuándo compensa.',
    image: 'ai-brain',
    imageAlt: 'Estanterías llenas de libros de colores',
    summary: [
      'AI Brain responde a tu equipo con los documentos de tu empresa y enlaza el documento del que sale cada respuesta.',
      'Si la respuesta no está en tus documentos, lo dice en vez de inventársela.',
      'Compensa cuando las mismas preguntas llegan siempre a la misma persona o la información está repartida entre carpetas y correos.',
      'Todavía no compensa si tus procesos no están escritos en ningún sitio.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
    lead: 'AI Brain es nuestro sistema de IA que responde a las preguntas de tu equipo con los documentos de tu empresa: manuales, procedimientos, tarifas, contratos y respuestas que ya se han dado a clientes. Cada respuesta enlaza el documento del que sale, para que cualquiera pueda comprobarla.',
    sections: [
      {
        h: 'En qué se diferencia de ChatGPT',
        p: [
          'ChatGPT responde con lo que aprendió de internet. No conoce tus tarifas, tu procedimiento de devoluciones ni lo que acordaste con un proveedor el año pasado.',
          'AI Brain busca primero en tus documentos y responde solo con lo que encuentra ahí. Si no encuentra nada, dice que no lo sabe en lugar de inventarlo.',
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
          'Si la empresa tiene pocos documentos y tu equipo sabe dónde está cada uno, bastan un buscador y unas carpetas ordenadas.',
          'Si los procesos no están escritos en ningún sitio, la IA no tiene de dónde sacar las respuestas. Antes hay que escribirlos. Eso es lo primero que revisamos en el Pack Diagnóstico.',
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
        h: 'Quién controla lo que hace',
        p: [
          'La IA actúa solo dentro de las reglas que defines. Si además de responder tiene que hacer algo, como enviar un correo o cambiar un pedido, una persona lo aprueba antes y queda registro.',
        ],
      },
    ],
    faq: [
      { q: '¿Qué documentos puede usar AI Brain?', a: 'Los que elijas: manuales, procedimientos, tarifas, contratos, preguntas frecuentes o respuestas que ya se han dado a clientes. Tú decides cuáles entran y quién puede consultar cada uno.' },
      { q: '¿Dónde lo usa mi equipo?', a: 'Donde ya trabaja: el correo, el chat de la empresa o la intranet.' },
      { q: '¿Quién monta AI Brain?', a: 'Lo montamos en Kumi Works, dentro del Pack AI, y formamos a tu equipo para usarlo.' },
    ],
    cta: { text: 'AI Brain es nuestro producto estrella y va dentro del Pack AI.', href: '/servicios/ai', label: 'Ver el Pack AI' },
  },
  {
    slug: 'diagnostico-antes-de-ia',
    title: 'Cómo empezar a usar IA en tu empresa sin tirar dinero',
    description:
      'Antes de pagar una herramienta de IA, apunta las tareas que se repiten y ordénalas por impacto. Así decides qué automatizar primero, con IA o sin ella.',
    image: 'diag',
    imageAlt: 'Cinta adhesiva, tijeras, un cúter y notas adhesivas sobre una mesa azul',
    summary: [
      'Antes de elegir una herramienta, apunta durante una semana las tareas que se repiten.',
      'Muchas tareas se automatizan sin IA, que sale más barato y falla menos.',
      'La IA sirve cuando hay que entender texto: correos, contratos o reuniones.',
      'Empieza por lo que más horas ahorra con menos riesgo.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
    lead: 'Muchas empresas empiezan con la IA al revés: contratan una herramienta, luego buscan dónde usarla y a los pocos meses pagan licencias que casi nadie abre. Sale más barato empezar por las tareas.',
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
        h: 'Qué te entregamos en el Pack Diagnóstico',
        list: [
          'Una reunión inicial para entender tu negocio y lo que quieres conseguir.',
          'La revisión de lo que tengas: tu web y su posicionamiento en Google, tu app, tus herramientas y tus procesos.',
          'Las tareas que se pueden automatizar, con IA o sin ella.',
          'Un plan por fases, ordenado por impacto y por escrito.',
          'Una sesión final para explicarte el plan y resolver dudas.',
        ],
        p: ['El plan es tuyo y puedes ejecutarlo con quien quieras.'],
      },
    ],
    faq: [
      { q: '¿Cuánto cuesta empezar con IA en una pyme?', a: 'Depende de las tareas y de las herramientas que ya tengas. Con el diagnóstico sabes qué conviene hacer y cuánto costaría antes de gastar nada en licencias.' },
      { q: '¿Necesito saber de IA para hacer el diagnóstico?', a: 'No. Basta con que tu equipo apunte lo que hace durante una semana. Lo demás lo hacemos contigo.' },
      { q: '¿Quién puede hacer el diagnóstico?', a: 'Puedes hacerlo tú con los pasos de este artículo. Si prefieres que lo hagamos nosotros, es el Pack Diagnóstico de Kumi Works, y el plan es tuyo aunque luego trabajes con otra empresa.' },
    ],
    cta: { text: 'Si quieres el diagnóstico hecho por nosotros:', href: '/servicios/diagnosis', label: 'Ver el Pack Diagnóstico' },
  },
  {
    slug: 'preguntas-antes-de-encargar-una-web',
    title: 'Qué preguntar antes de encargar una web o una app',
    description:
      'Qué preguntar a una agencia o a un desarrollador antes de encargar una web o una app: propiedad del código, presupuesto, mantenimiento, SEO y formación.',
    image: 'web',
    imageAlt: 'Una persona dibuja bocetos de pantallas en papel junto a una taza',
    summary: [
      'El dominio y el código tienen que quedar a nombre de tu empresa.',
      'Pide por escrito qué entra en el presupuesto y qué queda fuera.',
      'Pregunta cuánto dura el mantenimiento incluido y cuánto cuesta después.',
      'Nadie puede prometerte el primer puesto en Google, pero sí lo básico bien hecho.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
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
          'Pide el alcance por escrito: qué páginas o pantallas, qué funciones, qué plazos y qué queda fuera. Si algo no está escrito, cuesta reclamarlo después.',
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
          'WordPress, si vas a publicar a menudo y quieres editarla tú; a medida, si buscas velocidad y un diseño propio. Quien te la haga debería explicarte por qué te recomienda una u otra.',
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
    faq: [
      { q: '¿Cuánto cuesta una web para una empresa?', a: 'Depende de cuántas páginas tenga, de si necesita tienda o funciones a medida y del mantenimiento. Pide siempre el alcance por escrito para poder comparar presupuestos.' },
      { q: '¿Cuánto se tarda en hacer una web?', a: 'Depende del alcance. Quien te la haga debería darte los plazos por fases, junto con el presupuesto.' },
      { q: '¿Quién me puede hacer una web o una app?', a: 'Una agencia, un desarrollador por su cuenta o un estudio como Kumi Works, que hace webs, apps y software a medida en remoto. Sea quien sea, hazle estas siete preguntas.' },
    ],
    cta: { text: 'En el Pack Build todo esto va por escrito.', href: '/servicios/build', label: 'Ver el Pack Build' },
  },
];
