import type { Faq, Pack } from './site';

export const DESCRIPTION =
  'Websites, apps, internal tools and AI systems for businesses in any country. Remote, with a written scope and quote before we start.';

export const PACKS: Pack[] = [
  {
    slug: 'diagnosis',
    photoAlt: 'An open notebook on a white table, with a pencil, glasses, a phone and a laptop',
    name: 'Pack Diagnosis',
    title: 'Pack Diagnosis: what your business needs and where to start',
    description:
      'We review your website, your app, your tools and how your business works, see what you need and give you a written plan with what to do first.',
    hook: 'Know what you need and where to start.',
    row: 'We review what you have (website, app, tools or the way you work) and tell you in writing what you need and what to do first.',
    intro:
      'You do not need to have a website. We can review an app, an internal tool or how your team works, and help you decide what you need if you are starting from scratch.',
    forWho: 'Businesses that want to improve their website, their app, their tools or the way they work, and businesses that have a problem or an idea and do not know what they need to solve it.',
    includesLabel: 'What it includes',
    includes: [
      'A meeting to get to know your business, what you already have and what you want to achieve.',
      'If you have a website, we review how it works and its Google ranking.',
      'If you have an app, we review how it works, what fails and what is missing.',
      'A review of your tools and the tasks that take up your team’s time.',
      'What you need: a website, an app, custom software, AI or making better use of what you already have.',
      'A plan in phases, in writing and free of jargon.',
      'A session to walk you through it and answer questions.',
    ],
    faq: [
      { q: 'Do you only review websites?', a: 'No. We review websites, apps, internal tools and the way your business works. In the first meeting we decide with you what to look at.' },
      { q: 'What if I do not have a website or an app yet?', a: 'It works for you too. You tell us what you want to achieve and we tell you what you need and where to start.' },
      { q: 'Do I have to hire you afterwards?', a: 'No. The plan is yours and you can carry it out with anyone you like.' },
      { q: 'How much does it cost?', a: 'It depends on your business, the scope and your budget. You get a fixed price before we start.' },
      { q: 'How long does it take?', a: 'It depends on what needs reviewing. You get the timeline along with the quote.' },
    ],
  },
  {
    slug: 'build',
    photoAlt: 'A desk with a computer by a window, in low light',
    name: 'Pack Build',
    title: 'Pack Build: websites, apps and custom software for businesses',
    description:
      'We build your website, your app or the tool you are missing, and connect it to what you already use. When it is done, we show you how to run it.',
    hook: 'Build or connect what you are missing.',
    row: 'We build your website, your app or the tool you are missing, and connect it to what you already use.',
    forWho: 'Businesses that need a website or an app, or software made for the way they work.',
    includesLabel: 'What it includes',
    includes: [
      'Websites and WordPress that look good on a phone and are ready for Google.',
      'Android and iOS apps.',
      'Internal tools: CRMs, dashboards or order management.',
      'Connection to what you already use: your ERP, your CRM or your spreadsheets.',
      'Moving old systems to a current one.',
      'Training so you can run it yourself.',
      'The first months of maintenance and support.',
    ],
    faq: [
      {
        q: 'Custom website or WordPress?',
        a: 'WordPress if you will publish often and want to edit it yourself. Custom if you want more speed and a design of your own.',
      },
      { q: 'Do we have to drop the tools we use?', a: 'No. We connect the new tool to the ones you already have.' },
      { q: 'Who owns the code?', a: 'You do. The code we write for your business belongs to your business.' },
      { q: 'What happens when the support months end?', a: 'You continue with a monthly fee, or you take the code and run it yourselves.' },
    ],
  },
  {
    slug: 'ai',
    photoAlt: 'A laptop and a cup of coffee on a light wooden table, seen from above',
    name: 'Pack AI',
    title: 'Pack AI: custom AI solutions for your business',
    description:
      'We help you bring AI into your business with custom products such as AI Brain, assistants, automations and training for your team.',
    hook: 'Custom AI for your business, with your rules.',
    row: 'We help you bring AI into your business with custom products, such as AI Brain, and train your team to work with them.',
    intro:
      'Our flagship product is AI Brain. It brings together documents, processes and what your team knows, so anyone can find the answer in seconds.',
    forWho: 'Businesses that have tried AI and want to use it in their daily work.',
    includesLabel: 'What it can include',
    includes: [
      'Custom AI products for your business processes.',
      'AI Brain, with your documents, processes and internal knowledge.',
      'Assistants and agents for customer service, sales or internal tasks.',
      'AI automations inside the tools you already use.',
      'Training so your team can work with AI and review what it does.',
      'The first months of advice and maintenance.',
    ],
    control:
      'The AI only acts within the rules you define. A person reviews what matters and every action is logged.',
    faq: [
      {
        q: 'What if the AI gets it wrong?',
        a: 'Actions with consequences go through a person before they run, and every answer links to the document it comes from.',
      },
      { q: 'Do we need to know about AI?', a: 'No. We train your team to work with AI and review what it does, even if they are starting from scratch.' },
    ],
  },
];

export const STEPS = [
  { name: 'We get to know you', text: 'You tell us what you need and we look at it with you.' },
  { name: 'We propose', text: 'Scope, timeline and quote in writing.' },
  { name: 'We build', text: 'Short phases, with AI reviewed by a person.' },
  { name: 'We show you what we have done', text: 'You try it at each phase and decide with us.' },
  { name: 'We put it live', text: 'We launch it and train your team.' },
  { name: 'We stay with you', text: 'Maintenance, support and improvements when you need them.' },
];

export const MAINTENANCE =
  'The Build and AI packs include the first months of maintenance and support. After that you can continue with a monthly fee, if it suits you.';

export const SCOPE_LINE =
  'Every business is different, so you get the scope and the quote in writing before we start.';

export const HOME_FAQ: Faq[] = [
  {
    q: 'How much does a project cost?',
    a: 'Prices are flexible and depend on your business, the scope of the project and your budget. You get the scope and the price in writing before we start.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes. The studio is in Mallorca, Spain, and we work remotely with businesses in any country. If your business is in the Balearic Islands, we can also come to see you.',
  },
  {
    q: 'What is AI Brain?',
    a: 'It is our flagship product, an AI system that brings together your company’s documents, processes and knowledge, so your team finds the answer in seconds. It comes with Pack AI.',
  },
  {
    q: 'What happens when the project ends?',
    a: 'In the Build and AI packs, the first months of maintenance and support are included. After that you can continue with a monthly fee.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do. The code we write for your business belongs to your business.',
  },
];


export const BUILT = {
  title: 'What we have built.',
  intro: 'A selection from our track record and our own projects.',
  items: [
    { tag: 'Applied AI', title: 'An assistant running several AI models', text: 'For clients in Germany, Austria and Switzerland: it answers in their language, in real time, and switches model if one fails.' },
    { tag: 'Applied AI', title: 'Generative AI automations', text: 'Projects for the clients of a large consultancy, as technical lead.' },
    { tag: 'Applied AI', title: 'AI products for businesses', text: 'Generative AI tools for internal use and for clients, from idea to production.' },
    { tag: 'E-commerce', title: 'From exporting to selling online', text: 'A cosmetics laboratory started selling online, with shops on WordPress and PrestaShop.' },
    { tag: 'Tourism', title: 'Measurement for a hotel chain', text: 'Tagging and analytics for the booking websites of an international hotel chain.' },
    { tag: 'Analytics', title: 'Reliable data on websites and apps', text: 'GA4, Firebase and Tag Manager set up for each business, with the data validated.' },
    { tag: 'Product', title: 'Dashboards to decide with', text: 'Measurement of web platforms and Looker Studio dashboards for marketing, design and product.' },
    { tag: 'Open source', title: 'Omoikane', text: 'Long-term memory for AI coding agents. One Rust binary and one SQLite file, no server.', href: '/en/open-source/omoikane' },
    { tag: 'Tools', title: 'drac-plugins', text: 'Plugins for Claude Code that install with one command: memory, voice, SEO for agents and more.', href: 'https://github.com/marcmayol/drac-plugins' },
  ] as Work[],
};

import type { Area, Work } from './site';

export const SERVICES = {
  areasTitle: 'What we do.',
  areas: [
    {
      name: 'Artificial intelligence',
      text: 'Assistants and agents that work with your company’s documents and tools, within the rules you set. We use models from OpenAI, Anthropic and Google, and pick the one that fits each task best.',
      list: [
        'AI Brain, which answers from your company’s documents.',
        'Agents that look up and update your tools.',
        'Automations that read emails, forms or PDFs.',
        'Training so your team can work with AI.',
      ],
    },
    {
      name: 'Websites and online shops',
      text: 'Custom or WordPress websites and online shops, fast on a phone and ready for Google.',
      list: ['Company websites and campaign pages.', 'Online shops on PrestaShop or WordPress.', 'Technical SEO and text people understand.', 'Training so you can publish yourself.'],
    },
    {
      name: 'Apps and custom software',
      text: 'Android and iOS apps and internal tools made for the way you work, connected to what you already use.',
      list: ['Mobile apps.', 'CRMs and dashboards.', 'Connection to your ERP, your APIs or your spreadsheets.', 'Migration of old systems.'],
    },
    {
      name: 'Analytics and data',
      text: 'We measure what happens on your website and your app so you can decide with data. We have done this since long before AI.',
      list: ['GA4, Google Tag Manager and Firebase.', 'Looker Studio dashboards.', 'Data quality reviews.'],
    },
  ] as Area[],
  techTitle: 'What we work with.',
  techIntro: 'The tools we use every day. On each project we pick what fits best with what you already have.',
  tech: [
    { name: 'AI', items: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'OpenAI', 'Claude', 'Gemini', 'Azure Foundry', 'Hugging Face'] },
    { name: 'Automation and cloud', items: ['n8n', 'Power Automate', 'Azure', 'AWS'] },
    { name: 'Voice and video', items: ['ElevenLabs', 'HeyGen'] },
    { name: 'Web', items: ['Astro', 'WordPress', 'PrestaShop', 'PHP', 'JavaScript'] },
    { name: 'Apps', items: ['Kotlin', 'Kotlin Multiplatform', 'Android', 'iOS'] },
    { name: 'Data', items: ['GA4', 'Google Tag Manager', 'Firebase', 'Looker Studio', 'Power BI'] },
  ],
  promisesTitle: 'On every project.',
  promises: [
    { name: 'Scope and price in writing', text: 'Before we start you know what is in, what is out, what it costs and how long it takes.' },
    { name: 'You talk to the person who builds it', text: 'The person in the first meeting is the one who designs and codes, with no salespeople in between.' },
    { name: 'The code is yours', text: 'What we build for your business belongs to your business. If you ever change provider, you take it with you.' },
    { name: 'Progress at every phase', text: 'We work in short phases, and at the end of each one you see something that works.' },
    { name: 'AI with rules', text: 'AI acts within the rules you set, and anything that matters goes through a person.' },
    { name: 'We stay on afterwards', text: 'The first months of maintenance and support are included. After that, a monthly fee if it suits you.' },
  ],
};

export const APPS = {
  title: 'Our free apps.',
  intro: 'Two Android apps we designed, built and published on Google Play. They are free, with no ads and no accounts. Install them and see how we work.',
  playLabel: 'Get it on Google Play',
  postLabel: 'Read the article',
  items: [
    {
      name: 'Appetite Chronicles',
      tag: 'Food journal',
      text: 'A food journal that asks you: pick the hours and how often, and log a meal from the reminder itself, without opening the app.',
      points: ['Meals, walks, mood and gym, each switched on separately.', 'Your journal by day, week or month, as a PDF or image to share.', 'No account and no server: everything stays on your phone.'],
      image: 'app-cronicas-en',
      imageAlt: 'Weekly view of Appetite Chronicles, with the meals, minutes walked and notes for each day',
      play: 'https://play.google.com/store/apps/details?id=com.marcm.cronicasapetito.play&hl=en',
      post: '/en/blog/appetite-chronicles',
    },
    {
      name: 'Building My Future',
      tag: 'Gym',
      text: 'It guides your workout as you train, logs your weights and sets, and tells you when to add weight and why.',
      points: ['The rest timer alerts you even with the screen off.', 'A 100-day challenge and eleven more routines, or your own.', 'Works with Wear OS and Health Connect, with no accounts or ads.'],
      image: 'app-bmf',
      imageAlt: 'Building My Future home screen on day 27 of the 100-day plan',
      play: 'https://play.google.com/store/apps/details?id=com.marcmayol.buildingmyfuture&hl=en',
      post: '/en/blog/building-my-future',
    },
  ] as import('./site').App[],
};
