import type { Faq, Pack } from './site';

export const DESCRIPTION =
  'Websites, apps, internal tools and AI systems for businesses. Remote, in English or Spanish, with a written scope and quote before we start.';

export const PACKS: Pack[] = [
  {
    slug: 'insight',
    photoAlt: 'An antique brass microscope on a black background',
    name: 'Pack Insight',
    title: 'Pack Insight: technology audit and AI roadmap for your business',
    description:
      'We look at how your business works and give you a written, phased plan with the technology and AI improvements that save you the most time.',
    hook: 'Know where to invest before you spend.',
    row: 'We review how your business works and give you a written, phased plan with what to automate first.',
    forWho: 'Businesses that lose hours to repetitive tasks and do not know where to start.',
    includesLabel: 'What it includes',
    includes: [
      'A first meeting to understand your business and what you want to achieve.',
      'A review of your tools, processes and data.',
      'The tasks that can be automated, with or without AI.',
      'A written plan in phases, ordered by impact.',
      'A final session to walk you through the plan and answer questions.',
    ],
    faq: [
      { q: 'Do I have to hire you afterwards?', a: 'No. The plan is yours and you can carry it out with anyone you like.' },
      { q: 'How much does it cost?', a: 'Prices are flexible: they depend on your business, the scope and your budget. You get a fixed price in writing before we start.' },
      {
        q: 'How long does it take?',
        a: 'It depends on the business and on what needs reviewing. You get the timeline in writing along with the quote.',
      },
    ],
  },
  {
    slug: 'launch',
    photoAlt: 'A hand holding a phone over a notebook, next to an open laptop',
    name: 'Pack Launch',
    title: 'Pack Launch: web design, WordPress and apps for businesses',
    description:
      'Custom websites, WordPress and simple apps for Android and iOS. Fast, mobile-friendly, with basic SEO and training so you can run them yourself.',
    hook: 'A website or app you can run yourself.',
    row: 'Your website, your WordPress or a simple Android and iOS app, with basic SEO and training so you can run it yourself.',
    forWho: 'Businesses that need their first website or app, or want to replace the one they have.',
    includesLabel: 'What it includes',
    includes: [
      'Custom design with your brand.',
      'A mobile-friendly website, or an app for Android and iOS.',
      'Basic SEO so people find you on Google.',
      'Contact form, legal pages and analytics.',
      'Training so you can change the content yourself.',
      'The first months of maintenance and support.',
    ],
    faq: [
      {
        q: 'Custom website or WordPress?',
        a: 'WordPress if you will publish often and want to edit it yourself. Custom if you want speed and a design that does not look like anyone else’s.',
      },
      { q: 'Can I change the text myself?', a: 'Yes. We show you how during the training.' },
      {
        q: 'What happens when the support months end?',
        a: 'You continue with a monthly maintenance fee, or you take the website and run it yourself.',
      },
    ],
  },
  {
    slug: 'build',
    photoAlt: 'Blue and grey network cables plugged into a switch',
    name: 'Pack Build',
    title: 'Pack Build: custom software development for businesses',
    description:
      'Internal tools, CRMs, dashboards and custom apps, connected to your ERP, your APIs or your spreadsheets.',
    hook: 'Custom tools that connect to what you already use.',
    row: 'Internal tools, CRMs, dashboards and custom apps, connected to what your business already uses.',
    forWho: 'Businesses with their own processes that no off-the-shelf tool handles well.',
    includesLabel: 'What it includes',
    includes: [
      'Requirements analysis and solution design.',
      'Development of the website, app or internal tool.',
      'Connection to what your business already uses: APIs, CRM, ERP or spreadsheets.',
      'Automation of repetitive tasks.',
      'Testing, launch and team training.',
      'The first months of maintenance and support.',
    ],
    faq: [
      { q: 'Do we have to drop the tools we use?', a: 'No. We connect the new tool to the ones you already have.' },
      { q: 'Who owns the code?', a: 'You do. The code we write for your business belongs to your business.' },
      {
        q: 'How do I know how the project is going?',
        a: 'We show you progress at the end of each phase and you decide the next step with us.',
      },
    ],
  },
  {
    slug: 'ai',
    photoAlt: 'An Nvidia graphics chip on its board, in black and white',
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
  { name: 'We talk', text: 'You tell us what you need and how your team works.' },
  { name: 'We propose', text: 'We send you scope, timeline and quote in writing.' },
  { name: 'We build together', text: 'You see progress in each phase and decide with us.' },
  { name: 'We stay with you', text: 'Maintenance, support and improvements when you need them.' },
];

export const MAINTENANCE =
  'Every pack includes the first months of maintenance and support. After that you can continue with a monthly fee, if it suits you.';

export const SCOPE_LINE =
  'Every business is different, so you get the scope and the quote in writing before we start.';

export const HOME_FAQ: Faq[] = [
  {
    q: 'How much does a project cost?',
    a: 'Prices are flexible: they depend on your business, the scope of the project and your budget. You get the scope and the price in writing before we start.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes. The studio is in Mallorca, Spain, and we work remotely with businesses in any country, in English or Spanish.',
  },
  {
    q: 'What is AI Brain?',
    a: 'It is our flagship product: an AI system that brings together your company’s documents, processes and knowledge, so your team finds the answer in seconds. It comes with Pack AI.',
  },
  {
    q: 'What happens when the project ends?',
    a: 'In the Launch, Build and AI packs, the first months of maintenance and support are included. After that you can continue with a monthly fee.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do. The code we write for your business belongs to your business.',
  },
];
