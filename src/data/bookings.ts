/** Página de reservas y citas, y los tres ejemplos de la portada. */
export const EXAMPLES = {
  es: {
    title: 'Tareas que podemos automatizar.',
    intro: 'Tres ejemplos. En cada uno decides qué hace el sistema solo y qué revisa antes una persona.',
    cols: ['Hoy', 'El sistema', 'Tú'],
    items: [
      { title: 'Un cliente cancela su cita', cells: ['Alguien llama uno por uno a los de la lista de espera.', 'Ofrece el hueco al siguiente y prepara el cambio.', 'Lo confirmas.'], link: 'Ver reservas y citas' },
      { title: 'Las mismas preguntas en un alojamiento', cells: ['Recepción repite horarios, accesos y normas en varios idiomas.', 'Responde con tu información, en el idioma del huésped.', 'Contestas lo que no sabe, con la conversación delante.'] },
      { title: 'Pedidos que llegan por correo', cells: ['Alguien copia cada pedido a una hoja de cálculo.', 'Lee el pedido, rellena los datos y marca los que faltan.', 'Revisas solo los incompletos.'] },
    ] as { title: string; cells: string[]; link?: string }[],
  },
  en: {
    title: 'Tasks we can automate.',
    intro: 'Three examples. In each one you decide what the system does on its own and what a person checks first.',
    cols: ['Today', 'The system', 'You'],
    items: [
      { title: 'A customer cancels their appointment', cells: ['Someone calls everyone on the waiting list, one by one.', 'It offers the slot to the next person and prepares the change.', 'You confirm it.'], link: 'See bookings and appointments' },
      { title: 'The same questions at a hotel or rental', cells: ['Reception repeats opening hours, directions and house rules in several languages.', 'It answers with your information, in the guest’s language.', 'You answer what it does not know, with the conversation in front of you.'] },
      { title: 'Orders that arrive by email', cells: ['Someone copies each order into a spreadsheet.', 'It reads the order, fills in the data and flags what is missing.', 'You check only the incomplete ones.'] },
    ] as { title: string; cells: string[]; link?: string }[],
  },
};

export const BOOKINGS = {
  es: {
    title: 'Sistema de reservas y citas a medida para tu negocio',
    description: 'Hacemos tu sistema de reservas según cómo trabajas: lista de espera, recordatorios, cambios de última hora y días enteros que hay que mover.',
    crumb: 'Reservas y citas',
    service: 'Sistemas de reservas y citas a medida',
    h1: 'Que una cancelación no deje un hueco.',
    lead: 'Hacemos tu sistema de reservas según cómo trabajas: lista de espera, cambios de última hora y días enteros que hay que mover.',
    cta: 'Cuéntanos cómo reservas',
    problemsTitle: 'Cuando la agenda no ayuda.',
    problems: [
      'Cancelan por la mañana y toca llamar uno por uno para llenar el hueco.',
      'Te pones enfermo y tienes que avisar a todos los de ese día.',
      'Tu agenda digital no te deja hacer un cambio que en papel haces con un tachón.',
    ],
    canTitle: 'Qué puede hacer tu agenda.',
    canIntro: 'Buena parte no necesita IA. Te lo decimos antes de presupuestarlo.',
    groups: [
      { name: 'Sin IA', items: ['Reservas desde tu web o tu app.', 'Recordatorios y confirmaciones.', 'Lista de espera que ofrece cada hueco por orden.', 'Mover o cancelar un día entero de una vez.'] },
      { name: 'Con IA', items: ['Entender mensajes como «¿puede ser el jueves por la tarde?».', 'Responder dudas con la información de tu negocio.', 'Atender en el idioma de cada cliente.'] },
    ],
    rulesTitle: 'Tú pones las reglas.',
    rules: ['Eliges qué cambios se hacen solos y cuáles confirmas.', 'Decides si el cliente tiene que aceptar antes de mover su cita.', 'Lo que el sistema no entiende te llega con la conversación.', 'Podemos guardar un registro de cada cambio.'],
    faqTitle: 'Preguntas.',
    faq: [
      { q: '¿Tengo que dejar la agenda que uso?', a: 'No siempre. Miramos si se puede conectar y qué le falta. Si no compensa, te proponemos otra.' },
      { q: '¿Sirve para un negocio pequeño?', a: 'Sí. El alcance se ajusta a lo que necesitas y puedes empezar por una sola parte.' },
      { q: '¿Cuánto cuesta?', a: 'Depende del alcance. La primera reunión es gratis, y cuando sepamos qué necesitas te damos el presupuesto por escrito.' },
    ],
    closing: 'Cuéntanos cómo organizas las citas y te decimos qué se puede mejorar.',
    demo: {
      day: 'Martes',
      tag: 'Ejemplo de agenda',
      booked: 'Confirmado',
      slots: [['09:00', 'Marina'], ['10:00', 'Joan'], ['11:00', 'Andrés'], ['12:00', 'Elena'], ['13:00', 'Tomeu']],
      steps: [
        { name: 'Andrés', note: 'Confirmado', msg: 'Prueba qué pasa cuando alguien cancela.', action: 'Andrés cancela' },
        { name: 'Hueco libre', note: 'Andrés ha cancelado', msg: 'Quedan libres las 11:00. Lucía es la primera de la lista de espera.', action: 'Ofrecer el hueco a Lucía' },
        { name: 'Ofrecido a Lucía', note: 'Ha aceptado', msg: 'Lucía ha aceptado. Falta tu confirmación.', action: 'Confirmar el cambio' },
        { name: 'Lucía', note: 'Confirmado', msg: 'Lucía tiene la cita de las 11:00.', action: 'Volver a empezar' },
      ],
    },
  },
  en: {
    title: 'Custom booking and appointment systems for your business',
    description: 'We build your booking system around the way you work: waiting list, reminders, last-minute changes and whole days that need to move.',
    crumb: 'Bookings and appointments',
    service: 'Custom booking and appointment systems',
    h1: 'A cancellation should not leave a gap.',
    lead: 'We build your booking system around the way you work: waiting list, last-minute changes and whole days that need to move.',
    cta: 'Tell us how you take bookings',
    problemsTitle: 'When the calendar does not help.',
    problems: [
      'Someone cancels in the morning and you have to call people one by one to fill the slot.',
      'You fall ill and have to tell everyone booked that day.',
      'Your digital calendar will not let you make a change you would make on paper by crossing out a line.',
    ],
    canTitle: 'What your calendar can do.',
    canIntro: 'Much of this does not need AI. We tell you before we quote.',
    groups: [
      { name: 'Without AI', items: ['Bookings from your website or app.', 'Reminders and confirmations.', 'A waiting list that offers each slot in order.', 'Moving or cancelling a whole day at once.'] },
      { name: 'With AI', items: ['Understanding requests such as “Could we move it to Thursday afternoon?”.', 'Answering questions with your business’s information.', 'Replying in each customer’s language.'] },
    ],
    rulesTitle: 'You set the rules.',
    rules: ['You choose which changes happen on their own and which ones you confirm.', 'You decide whether the customer has to accept before their appointment moves.', 'Anything the system does not understand reaches you with the conversation.', 'We can keep a record of every change.'],
    faqTitle: 'Questions.',
    faq: [
      { q: 'Do I have to give up the calendar I use?', a: 'Not always. We check whether it can be connected and what it lacks. If it is not worth it, we suggest another one.' },
      { q: 'Does it work for a small business?', a: 'Yes. The scope is adjusted to what you need, and you can start with one part.' },
      { q: 'How much does it cost?', a: 'It depends on the scope. The first meeting is free, and once we know what you need you get a written quote.' },
    ],
    closing: 'Tell us how you organise appointments and we will tell you what can be improved.',
    demo: {
      day: 'Tuesday',
      tag: 'Example calendar',
      booked: 'Confirmed',
      slots: [['09:00', 'Marina'], ['10:00', 'Joan'], ['11:00', 'Andrés'], ['12:00', 'Elena'], ['13:00', 'Tomeu']],
      steps: [
        { name: 'Andrés', note: 'Confirmed', msg: 'See what happens when someone cancels.', action: 'Andrés cancels' },
        { name: 'Free slot', note: 'Andrés has cancelled', msg: '11:00 is now free. Lucía is first on the waiting list.', action: 'Offer the slot to Lucía' },
        { name: 'Offered to Lucía', note: 'She has accepted', msg: 'Lucía has accepted. It needs your confirmation.', action: 'Confirm the change' },
        { name: 'Lucía', note: 'Confirmed', msg: 'Lucía has the 11:00 appointment.', action: 'Start again' },
      ],
    },
  },
};
