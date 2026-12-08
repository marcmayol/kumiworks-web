import { MAINTENANCE } from './site.en';
import type { Post } from './content';

export const METHOD = {
  title: 'How we work: method, use of AI and support',
  description:
    'The six steps of every Kumi Works project, how we use AI with rules and human oversight, and what happens after delivery.',
  hook: 'You know what you will get, what it costs and how it is going at every point.',
  steps: [
    {
      name: 'We get to know you',
      text: 'We sit down with you to understand your business, how your team works and what you need. We look at your tools and processes alongside you.',
    },
    {
      name: 'We propose',
      text: 'We send you the scope, phases, timeline and a fixed quote in writing, along with what is left out. We do not start until you approve it.',
    },
    {
      name: 'We build',
      text: 'We work in short phases. AI helps us write and test code faster, and a person reviews everything it does.',
    },
    {
      name: 'We show you what we have done',
      text: 'At the end of each phase you see something that works, try it and tell us what to change. We decide the next step together, and if something changes, we talk about it before touching the budget.',
    },
    {
      name: 'We put it live',
      text: 'We launch your website, your app or your AI system with your real data, and train your team so they can use it from day one.',
    },
    {
      name: 'We stay with you',
      text: 'The first months of maintenance and support are included. After that we carry on with a monthly fee if it suits you, and every improvement is quoted in writing before we do it.',
    },
  ],
  ai: [
    'We use AI to write, review and test code faster. A person reviews everything it produces before it reaches your business.',
    'When we set up AI for your business, you set the rules: which documents it uses, what it can do and what it has to check first. Actions with consequences go through a person, and everything it does is logged.',
    'We tell you which part of each delivery the AI does and which part we do.',
  ],
  after: [
    MAINTENANCE,
    'Any improvements you ask for later are also quoted in writing before we do them.',
    'The code we write for your business belongs to your business. If one day you want to work with someone else, you take it with you.',
  ],
};

export const POSTS: Post[] = [
  {
    slug: 'ai-brain',
    title: 'AI that answers from your company’s documents: AI Brain',
    description:
      'An AI assistant that answers from your company’s manuals, price lists and procedures, and shows where each answer comes from. What AI Brain is and when it pays off.',
    image: 'ai-brain',
    imageAlt: 'Shelves full of colourful books',
    summary: [
      'AI Brain answers your team from your company’s documents and links the document each answer comes from.',
      'If the answer is not in your documents, it says so instead of making it up.',
      'It pays off when the same questions keep reaching the same person, or information is spread across folders and emails.',
      'It does not pay off yet if your processes are not written down anywhere.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
    lead: 'AI Brain is our AI system that answers your team’s questions using your company’s documents: manuals, procedures, price lists, contracts and replies already sent to customers. Every answer links to the document it comes from, so anyone can check it.',
    sections: [
      {
        h: 'How it differs from ChatGPT',
        p: [
          'ChatGPT answers with what it learned from the internet. It does not know your prices, your returns procedure or what you agreed with a supplier last year.',
          'AI Brain searches your documents first and answers only with what it finds there. If it finds nothing, it says it does not know instead of making something up.',
        ],
      },
      {
        h: 'When it pays off',
        p: ['It usually pays off when one of these things happens:'],
        list: [
          'The same questions keep reaching the same person.',
          'Information is spread across shared folders, emails and someone’s head.',
          'A new hire takes weeks to learn where everything is.',
          'Answering a customer means opening several documents.',
        ],
      },
      {
        h: 'When it does not pay off yet',
        p: [
          'If the business has few documents and your team knows where each one is, a search box and tidy folders are enough.',
          'If processes are not written down anywhere, the AI has nowhere to get answers from. They need writing first. That is the first thing we review in Pack Diagnosis.',
        ],
      },
      {
        h: 'What it takes to set one up',
        list: [
          'Choosing which documents go in and which stay out.',
          'Deciding who can see what. A salesperson does not need the payroll.',
          'Putting it where the team already works: email, chat or the intranet.',
          'Having a person review the answers for the first few weeks and fix the documents that fall short.',
        ],
      },
      {
        h: 'Who controls what it does',
        p: [
          'The AI only acts within the rules you define. If, besides answering, it has to do something, such as sending an email or changing an order, a person approves it first and it is logged.',
        ],
      },
    ],
    faq: [
      { q: 'Which documents can AI Brain use?', a: 'The ones you choose: manuals, procedures, price lists, contracts, FAQs or replies already sent to customers. You decide which go in and who can see each one.' },
      { q: 'Where does my team use it?', a: 'Where they already work: email, the company chat or the intranet.' },
      { q: 'Who sets up AI Brain?', a: 'Kumi Works, Marc Mayol’s studio. We set it up as part of Pack AI and train your team to use it.' },
    ],
    cta: { text: 'AI Brain is our flagship product and comes with Pack AI.', href: '/en/services/ai', label: 'See Pack AI' },
  },
  {
    slug: 'audit-before-ai',
    title: 'How to start using AI in your business without wasting money',
    description:
      'Before paying for an AI tool, write down the tasks that repeat and rank them by impact. That is how you decide what to automate first, with or without AI.',
    image: 'diag',
    imageAlt: 'Tape, scissors, a cutter and sticky notes on a blue table',
    summary: [
      'Before choosing a tool, write down the tasks that repeat for one week.',
      'Many tasks can be automated without AI, which is cheaper and fails less.',
      'AI is useful when text has to be understood: emails, contracts or meetings.',
      'Start with what saves the most hours at the lowest risk.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
    lead: 'Many businesses start with AI the wrong way round: they sign up for a tool and then look for somewhere to use it. A few months later they are paying for licences hardly anyone opens. Starting with the tasks costs less.',
    sections: [
      {
        h: 'Write down the repeated tasks',
        p: [
          'For one week, ask your team to write down what they do more than once: copying data from an email into a spreadsheet, answering the same questions, preparing the same report every Monday.',
          'For each task, note three things: how long it takes, how often it is done and what happens if it goes wrong.',
        ],
      },
      {
        h: 'Not everything needs AI',
        p: [
          'Moving data from a form into a spreadsheet can be automated without AI. It is cheaper and fails less.',
          'AI is useful when text has to be understood: reading an email and working out what the customer wants, finding a clause in a contract or summarising a meeting.',
        ],
      },
      {
        h: 'Order by impact',
        p: [
          'Start with what saves the most hours at the lowest risk. A task done a hundred times a month that takes a minute to fix when it goes wrong is a better candidate than one done once a year that costs money when it fails.',
        ],
      },
      {
        h: 'What you get with Pack Diagnosis',
        list: [
          'A first meeting to understand your business and what you want to achieve.',
          'A review of your website, your Google ranking, your tools and your processes.',
          'The tasks that can be automated, with or without AI.',
          'A written plan in phases, ordered by impact.',
          'A final session to walk you through the plan and answer questions.',
        ],
        p: ['The plan is yours and you can carry it out with anyone you like.'],
      },
    ],
    faq: [
      { q: 'How much does it cost to start with AI in a small business?', a: 'It depends on the tasks and the tools you already have. With the audit you know what is worth doing and what it would cost before spending anything on licences.' },
      { q: 'Do I need to know about AI to do the audit?', a: 'No. Your team only has to write down what they do for one week. We do the rest with you.' },
      { q: 'Who can do the audit?', a: 'You can do it yourself with the steps in this article. If you would rather we did it, that is Kumi Works’ Pack Diagnosis, and the plan is yours even if you then work with another company.' },
    ],
    cta: { text: 'If you want us to do the audit for you:', href: '/en/services/diagnosis', label: 'See Pack Diagnosis' },
  },
  {
    slug: 'questions-before-hiring-a-website',
    title: 'What to ask before commissioning a website or an app',
    description:
      'What to ask an agency or a developer before commissioning a website or an app: code ownership, quote, maintenance, SEO and training.',
    image: 'web',
    imageAlt: 'A person sketching screens on paper next to a mug',
    summary: [
      'The domain and the code have to be in your company’s name.',
      'Ask in writing what the quote includes and what it leaves out.',
      'Ask how long the included maintenance lasts and what it costs afterwards.',
      'Nobody can promise you the top spot on Google, but they can deliver the basics done properly.',
    ],
    published: '2026-12-07',
    updated: '2026-12-08',
    lead: 'Commissioning a website or an app without asking the right questions often ends in surprises: a domain in someone else’s name, a website you cannot touch or a maintenance bill nobody mentioned. These are the questions worth asking before you sign.',
    sections: [
      {
        h: '1. Who will own the code and the domain?',
        p: [
          'You. The domain should be registered in your company’s name, and the code delivered to you or kept in a repository you can access. If you ever change provider, you take them with you.',
        ],
      },
      {
        h: '2. What does the quote include and what does it leave out?',
        p: [
          'Ask for the scope in writing: which pages or screens, which features, what timeline and what is left out. If something is not written down, it is hard to claim it later.',
        ],
      },
      {
        h: '3. What happens after delivery?',
        p: [
          'A website or an app needs updates, backups and fixes. Ask whether maintenance is included, how long it lasts and what it costs afterwards.',
        ],
      },
      {
        h: '4. Can I change the text myself?',
        p: [
          'If you will publish often, you need to be able to do it without calling anyone. Ask whether training is included and which parts you will be able to edit.',
        ],
      },
      {
        h: '5. WordPress or custom?',
        p: [
          'WordPress if you will publish often and want to edit it yourself. Custom if you want speed and a design that does not look like anyone else’s. Whoever builds it should explain why they recommend one or the other.',
        ],
      },
      {
        h: '6. Will it show up on Google?',
        p: [
          'Nobody can promise you the top spot. What they should deliver is the basics done properly: titles and descriptions on every page, a fast mobile-friendly site, a sitemap and registration in Google Search Console.',
        ],
      },
      {
        h: '7. How will I see progress?',
        p: [
          'Ask how often you will see something working. Working in phases and reviewing at the end of each one avoids finding the problems on delivery day.',
        ],
      },
    ],
    faq: [
      { q: 'How much does a business website cost?', a: 'It depends on how many pages it has, whether it needs a shop or custom features, and on maintenance. Always ask for the scope in writing so you can compare quotes.' },
      { q: 'How long does it take to build a website?', a: 'It depends on the scope. Whoever builds it should give you the timeline by phase, along with the quote.' },
      { q: 'Who can build me a website or an app?', a: 'An agency, a freelance developer or a studio like Kumi Works, which builds websites, apps and custom software remotely. Whoever it is, ask them these seven questions.' },
    ],
    cta: { text: 'With Pack Build, all of this is in writing.', href: '/en/services/build', label: 'See Pack Build' },
  },
];
