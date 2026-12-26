import type { Lang } from '../i18n';
import type { Faq, Pack } from './site';

export type ToolText = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Cómo la hemos usado: solo trabajo real, sin nombres de clientes. */
  used: string[];
  can: string[];
  check: string;
  faq: Faq[];
  link?: { href: string; label: string };
};

export type Tool = { slug: string; name: string; pack: Pack['slug']; related: string[]; es: ToolText; en: ToolText };

export const TOOLS_PAGE = {
  es: {
    title: 'Herramientas de IA, nube y automatización con las que trabajamos',
    description: 'Qué hacemos con OpenAI, Claude, Gemini, Azure, AWS, n8n, Power Automate, Power BI y otras herramientas, y cuándo te conviene cada una.',
    h1: 'Trabajamos con lo que ya usas.',
    lead: 'Pulsa una herramienta y te contamos para qué la hemos usado y en qué casos te conviene.',
    crumb: 'Herramientas',
    all: 'Ver todas las herramientas',
    used: (n: string) => `Cómo hemos usado ${n}.`,
    can: (n: string) => `Qué podemos hacer con ${n}.`,
    check: (n: string) => `Antes de elegir ${n}.`,
    faq: 'Preguntas.',
    related: 'Combina bien con',
    ask: (n: string) => `¿Quieres usar ${n} en tu empresa? Cuéntanos para qué.`,
    trademark: (n: string) => `${n} es una marca de su propietario. Kumi Works trabaja por su cuenta y no representa a esa empresa.`,
  },
  en: {
    title: 'AI, cloud and automation tools we work with',
    description: 'What we do with OpenAI, Claude, Gemini, Azure, AWS, n8n, Power Automate, Power BI and other tools, and when each one suits you.',
    h1: 'We work with what you already use.',
    lead: 'Pick a tool to read what we have used it for and when it suits you.',
    crumb: 'Tools',
    all: 'See all the tools',
    used: (n: string) => `How we have used ${n}.`,
    can: (n: string) => `What we can do with ${n}.`,
    check: (n: string) => `Before you choose ${n}.`,
    faq: 'Questions.',
    related: 'Works well with',
    ask: (n: string) => `Want to use ${n} in your business? Tell us what for.`,
    trademark: (n: string) => `${n} is a trademark of its owner. Kumi Works is independent and does not represent that company.`,
  },
};

export const TOOLS: Tool[] = [
  {
    slug: 'openai',
    name: 'OpenAI',
    pack: 'ai',
    related: ['azure-foundry', 'claude', 'gemini'],
    es: {
      title: 'OpenAI para empresas: asistentes y automatizaciones con GPT',
      description: 'Conectamos los modelos de OpenAI con los documentos y programas de tu empresa: asistentes, lectura de correos y creación de imágenes.',
      h1: 'OpenAI, conectado con tu trabajo.',
      lead: 'Los modelos GPT entienden un correo, un contrato o una pregunta mal escrita. Nosotros los conectamos con tus datos y tus programas.',
      used: [
        'Hemos trabajado con modelos de OpenAI en asistentes que usan varios modelos y cambian a otro si el primero falla.',
        'También hemos creado con su modelo de imagen las ilustraciones de un catálogo propio de ejercicios de gimnasio.',
      ],
      can: ['Un asistente que responde con tus documentos.', 'Leer correos y formularios y pasar los datos a tu programa.', 'Clasificar mensajes y preparar borradores de respuesta.', 'Crear imágenes para un catálogo con un mismo estilo.'],
      check: 'Tener ChatGPT en la empresa y usar la API son cosas distintas. La API se paga por uso, así que calculamos el gasto con tus volúmenes antes de proponértela.',
      faq: [
        { q: '¿Necesito una cuenta de ChatGPT?', a: 'Para usar la API, no. Hace falta una cuenta de desarrollador, que se crea a nombre de tu empresa.' },
        { q: '¿Se puede usar un GPT dentro de mi propia nube?', a: 'Sí, a través de Azure Foundry, en la suscripción de Azure de tu empresa.' },
      ],
    },
    en: {
      title: 'OpenAI for business: assistants and automation with GPT',
      description: 'We connect OpenAI models to your company’s documents and software: assistants, email processing and image generation.',
      h1: 'OpenAI, connected to your work.',
      lead: 'GPT models understand an email, a contract or a badly written question. We connect them to your data and your software.',
      used: [
        'We have worked with OpenAI models in assistants that use several models and switch to another one if the first fails.',
        'We have also used its image model to create the illustrations for our own catalogue of gym exercises.',
      ],
      can: ['An assistant that answers from your documents.', 'Reading emails and forms and passing the data to your software.', 'Sorting messages and drafting replies.', 'Creating catalogue images in a single style.'],
      check: 'Having ChatGPT at work and using the API are different things. The API is billed by usage, so we estimate the cost with your volumes before we suggest it.',
      faq: [
        { q: 'Do I need a ChatGPT account?', a: 'Not to use the API. It needs a developer account, created in your company’s name.' },
        { q: 'Can I use a GPT inside my own cloud?', a: 'Yes, through Azure Foundry, in your company’s Azure subscription.' },
      ],
    },
  },
  {
    slug: 'claude',
    name: 'Claude',
    pack: 'ai',
    related: ['openai', 'gemini', 'n8n'],
    es: {
      title: 'Claude para empresas: agentes, documentos y programación',
      description: 'Trabajamos con Claude a diario y publicamos plugins para Claude Code. Lo conectamos con las herramientas y los documentos de tu empresa.',
      h1: 'Claude es la IA con la que programamos.',
      lead: 'La usamos a diario para escribir y revisar código, y conocemos bien hasta dónde llega.',
      used: [
        'Desarrollamos con Claude Code, con una persona que revisa cada cambio.',
        'Hemos publicado drac-plugins, una colección de plugins para Claude Code, y Omoikane, una memoria que permite a los agentes recordar entre sesiones. Los dos son de código abierto.',
      ],
      can: ['Agentes que consultan tus programas por MCP, un protocolo abierto para conectar la IA con otras herramientas.', 'Un asistente que lee documentos largos y dice de dónde sale cada respuesta.', 'Plugins y reglas de Claude Code para tu equipo técnico.', 'Formación para que tu equipo lo use con criterio.'],
      check: 'Un agente puede leer y escribir en tus programas. Decidimos contigo qué puede tocar y qué necesita la aprobación de una persona.',
      faq: [
        { q: '¿Qué diferencia hay entre Claude y Claude Code?', a: 'Claude es el asistente de Anthropic. Claude Code es su herramienta para programar, que trabaja con los ficheros de un proyecto.' },
        { q: '¿Puedo ver algo que hayáis hecho?', a: 'Sí. El código de drac-plugins y de Omoikane está en GitHub.' },
      ],
      link: { href: 'https://github.com/marcmayol/drac-plugins', label: 'Ver drac-plugins en GitHub' },
    },
    en: {
      title: 'Claude for business: agents, documents and coding',
      description: 'We work with Claude every day and publish plugins for Claude Code. We connect it to your company’s tools and documents.',
      h1: 'Claude is the AI we code with.',
      lead: 'We use it every day to write and review code, and we know its limits well.',
      used: [
        'We develop with Claude Code, and a person reviews every change.',
        'We have published drac-plugins, a collection of plugins for Claude Code, and Omoikane, a memory that lets agents remember between sessions. Both are open source.',
      ],
      can: ['Agents that query your software through MCP, an open protocol for connecting AI to other tools.', 'An assistant that reads long documents and says where each answer comes from.', 'Claude Code plugins and rules for your technical team.', 'Training so your team uses it with good judgement.'],
      check: 'An agent can read and write in your software. We decide with you what it can touch and what needs a person’s approval.',
      faq: [
        { q: 'What is the difference between Claude and Claude Code?', a: 'Claude is Anthropic’s assistant. Claude Code is its coding tool, which works with the files in a project.' },
        { q: 'Can I see something you have made?', a: 'Yes. The code for drac-plugins and Omoikane is on GitHub.' },
      ],
      link: { href: 'https://github.com/marcmayol/drac-plugins', label: 'See drac-plugins on GitHub' },
    },
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    pack: 'ai',
    related: ['openai', 'claude', 'hugging-face'],
    es: {
      title: 'Gemini para empresas: la IA de Google en tus procesos',
      description: 'Integramos los modelos Gemini de Google en asistentes y automatizaciones, solos o junto a otros modelos de IA.',
      h1: 'Gemini, cuando encaja mejor que otro modelo.',
      lead: 'Es la familia de modelos de Google. La probamos con tus casos junto a las demás y te enseñamos los resultados.',
      used: [
        'Hemos usado Gemini en proyectos que trabajan con modelos de varios proveedores.',
        'En esos proyectos, cada tarea va al modelo que mejor la resuelve, y si un proveedor falla, responde otro.',
      ],
      can: ['Comparar Gemini con otros modelos usando tus propios ejemplos.', 'Leer textos, imágenes y PDF para sacar los datos que necesitas.', 'Añadirlo como modelo de reserva a un asistente que ya tienes.', 'Automatizar tareas si tu empresa trabaja con Google Workspace.'],
      check: 'Las condiciones sobre el uso de los datos cambian entre la versión gratuita y la de pago. Las revisamos contigo antes de enviar información de tu empresa.',
      faq: [
        { q: '¿Cómo sé qué modelo me conviene?', a: 'Probamos varios con los mismos ejemplos de tu empresa y comparamos aciertos, tiempo y coste.' },
        { q: '¿Puedo cambiar de modelo más adelante?', a: 'Sí, si el programa se prepara para ello desde el principio. Es como preferimos hacerlo.' },
      ],
    },
    en: {
      title: 'Gemini for business: Google’s AI in your processes',
      description: 'We integrate Google’s Gemini models into assistants and automations, on their own or alongside other AI models.',
      h1: 'Gemini, when it fits better than another model.',
      lead: 'It is Google’s family of models. We test it on your cases alongside the others and show you the results.',
      used: [
        'We have used Gemini in projects that work with models from several providers.',
        'In those projects, each task goes to the model that handles it best, and if one provider fails, another one answers.',
      ],
      can: ['Comparing Gemini with other models using your own examples.', 'Reading text, images and PDFs to extract the data you need.', 'Adding it as a backup model to an assistant you already have.', 'Automating tasks if your company works with Google Workspace.'],
      check: 'The terms on data use differ between the free and paid versions. We go through them with you before sending any company information.',
      faq: [
        { q: 'How do I know which model suits me?', a: 'We test several with the same examples from your business and compare accuracy, time and cost.' },
        { q: 'Can I switch models later?', a: 'Yes, if the software is prepared for it from the start. That is how we prefer to do it.' },
      ],
    },
  },
  {
    slug: 'azure-foundry',
    name: 'Azure Foundry',
    pack: 'ai',
    related: ['azure', 'openai', 'power-automate'],
    es: {
      title: 'Azure Foundry: IA privada dentro de la nube de tu empresa',
      description: 'Montamos asistentes con modelos GPT en el Azure de tu empresa, conectados con tus herramientas, y revisamos contigo dónde se procesan los datos.',
      h1: 'Un GPT dentro de tu propia nube.',
      lead: 'Con Azure Foundry, el modelo se despliega en la suscripción de Azure de tu empresa y trabaja con tus permisos.',
      used: [
        'Lo hemos usado para desarrollar productos en los que la privacidad era un requisito: montamos el modelo en el entorno del cliente para que la información no saliera de él.',
        'Desde ahí, el asistente usaba por API las herramientas que el cliente ya tenía. También hemos guardado en ese entorno los datos con los que trabajaba.',
      ],
      can: ['Un asistente interno con acceso solo a los documentos que elijas.', 'Conectar el modelo con tus programas por API.', 'Guardar documentos y datos en tu propia suscripción.', 'Controlar quién lo usa con las cuentas de tu empresa.'],
      check: 'No todos los tipos de despliegue procesan los datos en la misma región. Si tienes que cumplir un requisito legal, lo comprobamos para el modelo y la región que vayas a usar.',
      faq: [
        { q: '¿Qué diferencia hay con usar ChatGPT?', a: 'ChatGPT es una aplicación de OpenAI. Con Azure Foundry el modelo se usa desde tu suscripción de Azure y lo conectamos con tus programas.' },
        { q: '¿Es lo mismo que Microsoft Foundry?', a: 'Sí. Microsoft la llamó Azure AI Foundry y ahora la llama Microsoft Foundry.' },
        { q: '¿Necesito tener Azure?', a: 'Sí, hace falta una suscripción. Si no la tienes, te ayudamos a crearla a nombre de tu empresa.' },
      ],
    },
    en: {
      title: 'Azure Foundry: private AI inside your company’s cloud',
      description: 'We build assistants with GPT models in your company’s Azure, connected to your tools, and check with you where the data is processed.',
      h1: 'A GPT inside your own cloud.',
      lead: 'With Azure Foundry, the model is deployed in your company’s Azure subscription and works with your permissions.',
      used: [
        'We have used it to develop products where privacy was a requirement: we set up the model in the client’s environment so the information would not leave it.',
        'From there, the assistant used the client’s existing tools through their APIs. We have also stored the data it worked with in that environment.',
      ],
      can: ['An internal assistant with access only to the documents you choose.', 'Connecting the model to your software through APIs.', 'Storing documents and data in your own subscription.', 'Controlling who uses it with your company accounts.'],
      check: 'Not every deployment type processes data in the same region. If you have a legal requirement to meet, we check it for the model and region you will use.',
      faq: [
        { q: 'How is it different from using ChatGPT?', a: 'ChatGPT is an OpenAI application. With Azure Foundry the model is used from your Azure subscription and we connect it to your software.' },
        { q: 'Is it the same as Microsoft Foundry?', a: 'Yes. Microsoft used to call it Azure AI Foundry and now calls it Microsoft Foundry.' },
        { q: 'Do I need to have Azure?', a: 'Yes, you need a subscription. If you do not have one, we help you create it in your company’s name.' },
      ],
    },
  },
  {
    slug: 'azure',
    name: 'Azure',
    pack: 'build',
    related: ['azure-foundry', 'power-bi', 'aws'],
    es: {
      title: 'Azure para empresas: programas y datos en la nube de Microsoft',
      description: 'Desplegamos en Azure programas a medida y servicios que conectan la IA con tus datos, con las cuentas y permisos de tu empresa.',
      h1: 'Tus programas en Azure, a nombre de tu empresa.',
      lead: 'Si ya trabajas con Microsoft 365, tus empleados pueden entrar en los programas nuevos con la cuenta que ya tienen.',
      used: [
        'Hemos desplegado en Azure, en contenedores, servicios que conectan asistentes de IA con datos internos de una empresa.',
        'También lo hemos usado para almacenar la información de los productos que desarrollamos.',
      ],
      can: ['Publicar un programa interno al que se entra con la cuenta de la empresa.', 'Guardar documentos y copias de seguridad.', 'Conectar un asistente de IA con tus bases de datos.', 'Revisar qué servicios pagas y cuáles puedes apagar.'],
      check: 'El coste depende de lo que contratas y de cuánto lo usas, y una máquina parada puede seguir generando gasto. Ponemos avisos desde el primer día.',
      faq: [
        { q: '¿Quién es el dueño de la cuenta?', a: 'Tu empresa. Nosotros trabajamos con un acceso que puedes quitar cuando quieras.' },
        { q: '¿Azure o AWS?', a: 'Si tu empresa ya usa Microsoft 365, Azure suele dar menos trabajo. Si ya tienes algo en AWS, lo normal es seguir ahí.' },
      ],
    },
    en: {
      title: 'Azure for business: software and data in Microsoft’s cloud',
      description: 'We deploy custom software on Azure, along with services that connect AI to your data, using your company’s accounts and permissions.',
      h1: 'Your software on Azure, in your company’s name.',
      lead: 'If you already work with Microsoft 365, your staff can sign in to new software with the account they already have.',
      used: [
        'We have deployed containerised services on Azure that connect AI assistants to a company’s internal data.',
        'We have also used it to store the information behind the products we develop.',
      ],
      can: ['Publishing internal software that staff open with their company account.', 'Storing documents and backups.', 'Connecting an AI assistant to your databases.', 'Reviewing which services you pay for and which you can switch off.'],
      check: 'The cost depends on what you contract and how much you use it, and a stopped machine can still generate charges. We set up alerts from day one.',
      faq: [
        { q: 'Who owns the account?', a: 'Your company. You grant us access and can revoke it at any time.' },
        { q: 'Azure or AWS?', a: 'If your company already uses Microsoft 365, Azure is usually less work. If you already have something on AWS, it normally makes sense to stay there.' },
      ],
    },
  },
  {
    slug: 'aws',
    name: 'AWS',
    pack: 'build',
    related: ['azure', 'n8n', 'openai'],
    es: {
      title: 'AWS para empresas: servidores y software a medida en la nube',
      description: 'Ponemos en marcha programas a medida en Amazon Web Services, con el tamaño que necesitas y con avisos de gasto.',
      h1: 'AWS, con el tamaño que necesitas.',
      lead: 'Amazon Web Services tiene cientos de servicios. Una empresa pequeña suele necesitar unos pocos, bien configurados.',
      used: [
        'Hemos montado en AWS el servidor de pruebas de uno de nuestros productos.',
        'Al parar las pruebas, apagamos el servidor para reducir el gasto.',
      ],
      can: ['Publicar tu programa o tu API en un servidor propio.', 'Separar la versión de pruebas de la que usan tus clientes.', 'Programar copias de seguridad.', 'Revisar una cuenta que ya tienes y ordenar permisos y gastos.'],
      check: 'Para una web sencilla, AWS puede ser más de lo que necesitas. Si un alojamiento más barato te sirve, te lo decimos.',
      faq: [
        { q: '¿Cuánto cuesta al mes?', a: 'Depende del tamaño y del uso. Te damos una estimación con el presupuesto y ponemos avisos por si se supera.' },
        { q: '¿Podéis trabajar con mi cuenta de AWS?', a: 'Sí. Nos das un acceso limitado a lo que haya que tocar y lo quitas al terminar.' },
      ],
    },
    en: {
      title: 'AWS for business: servers and custom software in the cloud',
      description: 'We get custom software running on Amazon Web Services, at the size you need and with spending alerts.',
      h1: 'AWS, at the size you need.',
      lead: 'Amazon Web Services has hundreds of services. A small business usually needs a few of them, properly configured.',
      used: [
        'We have set up the test server for one of our own products on AWS.',
        'When testing paused, we switched the server off to cut the cost.',
      ],
      can: ['Publishing your software or API on your own server.', 'Keeping the test version separate from the one your customers use.', 'Scheduling backups.', 'Reviewing an account you already have and tidying up permissions and costs.'],
      check: 'For a simple website, AWS may be more than you need. If cheaper hosting does the job, we tell you.',
      faq: [
        { q: 'How much does it cost per month?', a: 'It depends on size and usage. We give you an estimate with the quote and set alerts in case it goes over.' },
        { q: 'Can you work with my AWS account?', a: 'Yes. You give us access limited to what needs changing, and remove it when we finish.' },
      ],
    },
  },
  {
    slug: 'n8n',
    name: 'n8n',
    pack: 'ai',
    related: ['power-automate', 'openai', 'claude'],
    es: {
      title: 'n8n para empresas: automatizaciones en tu propio servidor',
      description: 'Instalamos n8n en tu servidor y conectamos tu web, tu correo y tus programas para que los datos pasen solos de uno a otro.',
      h1: 'n8n pasa los datos por ti.',
      lead: 'Sirve para unir programas que no se hablan: entra un formulario, se guarda en tu tabla y sale un aviso.',
      used: [
        'Tenemos n8n instalado en nuestro propio servidor. Con él hemos publicado en LinkedIn contenidos que preparamos en Notion.',
        'También lo usamos como parte de atrás de webs sencillas: recibe los datos de la página y los guarda.',
      ],
      can: ['Pasar los formularios de tu web a tu CRM o a una hoja de cálculo.', 'Avisar a tu equipo cuando entra un pedido.', 'Añadir un paso de IA que lea y clasifique mensajes.', 'Instalarlo en tu servidor y enseñarte a cambiar los flujos.'],
      check: 'Al instalarlo en tu servidor, alguien tiene que actualizarlo y vigilarlo. Podemos encargarnos nosotros o enseñar a tu equipo.',
      faq: [
        { q: '¿Hay que pagar licencia?', a: 'Puedes instalar gratis la versión Community en tu servidor para uso interno de tu empresa. Si va dentro de un producto que ofreces a terceros, revisamos qué licencia necesita. También hay una versión en la nube, de pago.' },
        { q: '¿n8n o Power Automate?', a: 'Si todo tu trabajo está en Microsoft 365, Power Automate suele bastar. Si mezclas programas de varias marcas, n8n te da más margen.' },
      ],
    },
    en: {
      title: 'n8n for business: automation on your own server',
      description: 'We install n8n on your server and connect your website, email and software so data moves between them on its own.',
      h1: 'n8n moves the data for you.',
      lead: 'It connects applications that do not normally work together: a form comes in, it is saved in your table and an alert goes out.',
      used: [
        'We run n8n on our own server. With it we have published to LinkedIn content we prepare in Notion.',
        'We also use it behind simple websites: it receives the data from the page and saves it.',
      ],
      can: ['Sending your website forms to your CRM or a spreadsheet.', 'Alerting your team when an order comes in.', 'Adding an AI step that reads and sorts messages.', 'Installing it on your server and showing you how to change the workflows.'],
      check: 'When it runs on your server, someone has to update it and keep an eye on it. We can do that, or teach your team.',
      faq: [
        { q: 'Is there a licence fee?', a: 'You can install the Community edition for free on your server for your company’s internal use. If it is part of a product you offer to others, we check which licence it needs. There is also a paid cloud version.' },
        { q: 'n8n or Power Automate?', a: 'If all your work is in Microsoft 365, Power Automate is usually enough. If you mix software from several vendors, n8n gives you more room.' },
      ],
    },
  },
  {
    slug: 'power-automate',
    name: 'Power Automate',
    pack: 'ai',
    related: ['power-bi', 'n8n', 'azure-foundry'],
    es: {
      title: 'Power Automate: automatiza tareas de Outlook, Teams y Excel',
      description: 'Creamos flujos de Power Automate para informes, avisos y aprobaciones en Microsoft 365, y los conectamos con agentes de Copilot Studio.',
      h1: 'Power Automate, para lo que repites en Microsoft 365.',
      lead: 'Si tu día pasa por Outlook, Teams, Excel y SharePoint, muchas tareas se pueden automatizar sin comprar otro programa.',
      used: [
        'Hemos hecho un flujo que cada mañana reúne datos, monta un informe y lo envía por correo. El informe lo construye el flujo con reglas fijas, sin IA.',
        'También hemos conectado flujos con agentes de Copilot Studio, para que el agente pueda consultar o registrar información.',
      ],
      can: ['Un informe diario que llega solo al correo.', 'Guardar los adjuntos en su carpeta y avisar a quien toca.', 'Aprobaciones de gastos o vacaciones desde Teams.', 'Dar a un agente de Copilot Studio acciones concretas.'],
      check: 'Microsoft 365 no cubre todas las automatizaciones. Antes de diseñar el flujo comprobamos si tu plan incluye los conectores, el tipo de flujo y las personas que lo van a usar.',
      faq: [
        { q: '¿Qué pasa si un flujo falla?', a: 'Lo preparamos para que avise a una persona con el motivo, y así nadie se entera tarde.' },
        { q: '¿Podremos cambiarlo nosotros?', a: 'Sí. Lo dejamos en tu cuenta y te enseñamos cómo está hecho.' },
      ],
    },
    en: {
      title: 'Power Automate: automate Outlook, Teams and Excel tasks',
      description: 'We build Power Automate flows for reports, alerts and approvals in Microsoft 365, and connect them to Copilot Studio agents.',
      h1: 'Power Automate, for what you repeat in Microsoft 365.',
      lead: 'If your day runs through Outlook, Teams, Excel and SharePoint, many tasks can be automated without buying another program.',
      used: [
        'We have built a flow that gathers data every morning, puts a report together and emails it. The flow builds the report with fixed rules, without AI.',
        'We have also connected flows to Copilot Studio agents, so the agent can look up or record information.',
      ],
      can: ['A daily report that arrives by email on its own.', 'Saving attachments in the right folder and alerting the right person.', 'Expense or holiday approvals from Teams.', 'Giving a Copilot Studio agent specific actions.'],
      check: 'Microsoft 365 does not cover every automation. Before designing the flow we check whether your plan includes the connectors, the type of flow and the people who will use it.',
      faq: [
        { q: 'What happens if a flow fails?', a: 'We set it up to alert a person with the reason, so nobody finds out late.' },
        { q: 'Will we be able to change it ourselves?', a: 'Yes. It stays in your account and we show you how it is built.' },
      ],
    },
  },
  {
    slug: 'power-bi',
    name: 'Power BI',
    pack: 'build',
    related: ['power-automate', 'azure', 'azure-foundry'],
    es: {
      title: 'Power BI: informes automáticos y paneles con diseño propio',
      description: 'Automatizamos tus informes en Power BI y diseñamos paneles que tu equipo entiende, con los datos actualizados.',
      h1: 'Informes de Power BI que se actualizan solos.',
      lead: 'Deja de montar el mismo informe cada semana. Conectamos tus datos y diseñamos el panel para la decisión que tienes que tomar.',
      used: [
        'Hemos hecho muchas automatizaciones para crear informes en Power BI sin prepararlos a mano.',
        'También diseñamos la parte visual de los paneles, con un estilo propio en lugar de la plantilla de siempre.',
      ],
      can: ['Unir Excel, tu programa de gestión y otras fuentes en un solo panel.', 'Programar la actualización de los datos.', 'Diseñar el panel con los colores y el estilo de tu empresa.', 'Limitar qué ve cada persona.'],
      check: 'Un panel bonito con datos malos lleva a malas decisiones. Primero revisamos de dónde sale cada cifra y quién la mantiene.',
      faq: [
        { q: '¿Podéis arreglar un informe que ya tenemos?', a: 'Sí. Revisamos los datos, los cálculos y el diseño, y te decimos si compensa arreglarlo o rehacerlo.' },
        { q: '¿Qué licencia necesito?', a: 'Depende de cuántas personas lo vean y de cómo lo compartas. Lo miramos contigo antes de empezar.' },
      ],
    },
    en: {
      title: 'Power BI: automated reports and custom-designed dashboards',
      description: 'We automate your Power BI reports and design dashboards your team understands, with up-to-date data.',
      h1: 'Power BI reports that update themselves.',
      lead: 'Stop building the same report every week. We connect your data and design the dashboard around the decision you have to make.',
      used: [
        'We have built many automations that create Power BI reports without preparing them by hand.',
        'We also design how the dashboards look, with a style of their own instead of the usual template.',
      ],
      can: ['Bringing Excel, your management software and other sources into one dashboard.', 'Scheduling data refreshes.', 'Designing the dashboard with your company’s colours and style.', 'Limiting what each person sees.'],
      check: 'A good-looking dashboard with bad data leads to bad decisions. First we check where each figure comes from and who maintains it.',
      faq: [
        { q: 'Can you fix a report we already have?', a: 'Yes. We review the data, the calculations and the design, and tell you whether to fix it or rebuild it.' },
        { q: 'Which licence do I need?', a: 'It depends on how many people will see it and how you share it. We look at it with you before we start.' },
      ],
    },
  },
  {
    slug: 'hugging-face',
    name: 'Hugging Face',
    pack: 'ai',
    related: ['gemini', 'azure-foundry', 'openai'],
    es: {
      title: 'Hugging Face: modelos de IA abiertos en tus equipos',
      description: 'Elegimos, probamos y ajustamos modelos abiertos de Hugging Face que pueden funcionar en tu servidor o dentro de un móvil.',
      h1: 'Modelos abiertos que funcionan en tus equipos.',
      lead: 'Hugging Face reúne miles de modelos de IA que se pueden descargar. Algunos caben en un móvil y trabajan sin conexión.',
      used: [
        'Hemos ajustado modelos abiertos con nuestros propios datos y los hemos publicado en Hugging Face.',
        'También hemos hecho una app para Android que reconoce un plato en una foto con un modelo que funciona en el propio móvil.',
      ],
      can: ['Un modelo en tu servidor, sin enviar los datos a otro proveedor.', 'IA dentro de una app, sin conexión.', 'Ajustar un modelo con ejemplos de tu empresa.', 'Comparar un modelo abierto con uno de pago en tu caso.'],
      check: 'Cada modelo tiene su licencia, y no todas permiten el uso comercial. La revisamos antes de usarlo, junto con el equipo que hace falta para moverlo.',
      faq: [
        { q: '¿Un modelo abierto es peor que uno de pago?', a: 'Para una tarea concreta puede bastar. Para tareas abiertas, los modelos de pago suelen acertar más. Lo medimos con tus ejemplos.' },
        { q: '¿Sale gratis?', a: 'Descargar el modelo, muchas veces sí. El gasto está en el equipo donde funciona y en prepararlo.' },
      ],
    },
    en: {
      title: 'Hugging Face: open AI models on your own hardware',
      description: 'We choose, test and fine-tune open models from Hugging Face that can run on your server or inside a phone.',
      h1: 'Open models that run on your hardware.',
      lead: 'Hugging Face hosts thousands of AI models you can download. Some fit on a phone and work offline.',
      used: [
        'We have fine-tuned open models with our own data and published them on Hugging Face.',
        'We have also built an Android app that recognises a dish in a photo with a model that runs on the phone itself.',
      ],
      can: ['A model on your server, without sending the data to another provider.', 'AI inside an app, offline.', 'Fine-tuning a model with examples from your business.', 'Comparing an open model with a paid one on your case.'],
      check: 'Each model has its own licence, and not all of them allow commercial use. We check it before using the model, along with the hardware it needs.',
      faq: [
        { q: 'Is an open model worse than a paid one?', a: 'For one specific task it can be enough. For open-ended tasks, paid models usually get more right. We measure it with your examples.' },
        { q: 'Is it free?', a: 'Downloading the model often is. The cost is in the hardware it runs on and in setting it up.' },
      ],
    },
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    pack: 'ai',
    related: ['heygen', 'openai', 'n8n'],
    es: {
      title: 'ElevenLabs para empresas: voces para anuncios y vídeos',
      description: 'Creamos con ElevenLabs la voz de tus anuncios y vídeos corporativos, en varios idiomas y sin volver al estudio por cada cambio.',
      h1: 'La voz de tus anuncios y tus vídeos.',
      lead: 'ElevenLabs convierte un guion en una locución. Si cambias una frase, se genera otra vez esa parte.',
      used: [
        'La hemos usado para hacer anuncios y vídeos corporativos.',
        'Escribimos el guion contigo. Si quieres, lo apruebas antes de que generemos la voz.',
      ],
      can: ['Locuciones para anuncios, vídeos y formación.', 'La misma pieza en varios idiomas.', 'Audio para una web o una app.', 'Montar el vídeo completo junto con HeyGen.'],
      check: 'Solo clonamos la voz de quien nos da su permiso por escrito. También revisamos si tu pieza tiene que avisar de que la voz está hecha con IA.',
      faq: [
        { q: '¿Puedo usar mi propia voz?', a: 'Sí, con tu permiso por escrito y una grabación tuya.' },
        { q: '¿Se nota que es una IA?', a: 'Depende de la voz, el idioma y el guion. Si quieres, te enseñamos una muestra antes de hacer la pieza completa.' },
      ],
    },
    en: {
      title: 'ElevenLabs for business: voices for ads and videos',
      description: 'We use ElevenLabs to create the voice for your ads and corporate videos, in several languages, without returning to the studio for each change.',
      h1: 'The voice for your ads and videos.',
      lead: 'ElevenLabs turns a script into a voice-over. If you change a sentence, only that part is generated again.',
      used: [
        'We have used it to make ads and corporate videos.',
        'We write the script with you. If you like, you approve it before we generate the voice.',
      ],
      can: ['Voice-overs for ads, videos and training.', 'The same piece in several languages.', 'Audio for a website or an app.', 'Producing the whole video together with HeyGen.'],
      check: 'We only clone the voice of someone who gives us written permission. We also check whether your piece has to say that the voice is made with AI.',
      faq: [
        { q: 'Can I use my own voice?', a: 'Yes, with your written permission and a recording of you.' },
        { q: 'Can people tell it is AI?', a: 'It depends on the voice, the language and the script. If you like, we show you a sample before making the whole piece.' },
      ],
    },
  },
  {
    slug: 'heygen',
    name: 'HeyGen',
    pack: 'ai',
    related: ['elevenlabs', 'openai', 'claude'],
    es: {
      title: 'HeyGen para empresas: vídeos corporativos con avatar',
      description: 'Hacemos con HeyGen vídeos corporativos y anuncios con un presentador creado con IA, a partir de un guion y sin rodaje.',
      h1: 'Vídeos con presentador, sin rodaje.',
      lead: 'HeyGen crea un vídeo con un avatar que habla a partir de un guion. Va bien para mensajes que cambian a menudo.',
      used: [
        'La hemos usado para hacer vídeos corporativos y anuncios.',
        'Preparamos el guion contigo. Si quieres, te enseñamos una prueba con el avatar antes de hacer el vídeo completo.',
      ],
      can: ['Vídeos para presentar tu empresa o un servicio.', 'Anuncios en varias versiones para probar cuál funciona.', 'Formación interna que se actualiza cambiando el texto.', 'El mismo vídeo en varios idiomas.'],
      check: 'Para una historia personal o para enseñar tu local, conviene grabar a personas de verdad. Un avatar con la cara de alguien necesita su permiso por escrito.',
      faq: [
        { q: '¿Puedo salir yo como avatar?', a: 'Sí. Hace falta una grabación tuya y tu permiso.' },
        { q: '¿Qué necesitáis para empezar?', a: 'Saber qué quieres contar, a quién y dónde se va a publicar. Con eso preparamos el guion.' },
      ],
    },
    en: {
      title: 'HeyGen for business: corporate videos with an avatar',
      description: 'We use HeyGen to make corporate videos and ads with an AI presenter, from a script and without filming.',
      h1: 'Videos with a presenter, without filming.',
      lead: 'HeyGen creates a video with an avatar that speaks from a script. It suits messages that change often.',
      used: [
        'We have used it to make corporate videos and ads.',
        'We prepare the script with you. If you like, we show you a test with the avatar before making the whole video.',
      ],
      can: ['Videos to present your company or a service.', 'Ads in several versions to test which one works.', 'Internal training you update by changing the text.', 'The same video in several languages.'],
      check: 'For a personal story, or to show your premises, it is better to film real people. An avatar with someone’s face needs their written permission.',
      faq: [
        { q: 'Can I be the avatar?', a: 'Yes. It takes a recording of you and your permission.' },
        { q: 'What do you need to get started?', a: 'To know what you want to say, to whom, and where it will be published. We prepare the script from that.' },
      ],
    },
  },
];

export const toolPaths = () => TOOLS.map((tool) => ({ params: { tool: tool.slug }, props: { tool } }));
