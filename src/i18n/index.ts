export type Lang = 'es' | 'en';

export const LANGS: Lang[] = ['es', 'en'];

export const ROUTES = {
  home: { es: '/', en: '/en' },
  services: { es: '/servicios', en: '/en/services' },
  method: { es: '/metodo', en: '/en/method' },
  blog: { es: '/blog', en: '/en/blog' },
  about: { es: '/sobre', en: '/en/about' },
  contact: { es: '/contacto', en: '/en/contact' },
  tools: { es: '/herramientas', en: '/en/tools' },
  bookings: { es: '/reservas', en: '/en/bookings' },
  mallorca: { es: '/mallorca', en: '/en/mallorca' },
  legalNotice: { es: '/legal/aviso-legal', en: '/en/legal/legal-notice' },
  privacy: { es: '/legal/privacidad', en: '/en/legal/privacy' },
  cookies: { es: '/legal/cookies', en: '/en/legal/cookies' },
  openSource: { es: '/software-libre', en: '/en/open-source' },
  omoikane: { es: '/software-libre/omoikane', en: '/en/open-source/omoikane' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const r = (lang: Lang, key: RouteKey) => ROUTES[key][lang];
export const packPath = (lang: Lang, slug: string) => `${r(lang, 'services')}/${slug}`;
export const toolPath = (lang: Lang, slug: string) => `${r(lang, 'tools')}/${slug}`;
export const postPath = (lang: Lang, slug: string) => `${r(lang, 'blog')}/${slug}`;
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const LOCALE = { es: 'es-ES', en: 'en-GB' } as const;
export const OG_LOCALE = { es: 'es_ES', en: 'en_GB' } as const;

export const fmtDate = (lang: Lang, d: string) =>
  new Date(d + 'T12:00:00Z').toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' });

export const UI = {
  es: {
    skip: 'Saltar al contenido',
    brandLabel: 'Kumi Works, inicio',
    menu: 'Menú',
    close: 'Cerrar',
    navLabel: 'Principal',
    nav: { services: 'Servicios', method: 'Método', blog: 'Blog', about: 'Sobre nosotros', contact: 'Contacto' },
    switchLabel: 'English',
    switchTitle: 'Read this page in English',
    home: 'Inicio',
    mallorca: 'Negocios de Mallorca',
    bookings: 'Reservas y citas',
    tools: 'Herramientas',
    askMeeting: 'Pide una primera reunión gratis',
    freeMeeting: 'La primera reunión es gratis. Hablas con quien hará el proyecto.',
    seeWork: 'Ver trabajos reales',
    tagline: 'Software e IA para empresas, en remoto.',
    sections: 'Secciones',
    packs: 'Packs',
    legalTitle: 'Legal y redes',
    linkedinCompany: 'LinkedIn',
    founder: 'fundador',
    askInfo: 'Pedir información',
    seePack: 'Ver el pack',
    meetBrain: 'Conocer AI Brain',
    legal: { legalNotice: 'Aviso legal', privacy: 'Privacidad', cookies: 'Cookies', openSource: 'Software libre' },
    crumbs: 'Ruta',
    photos: 'Fotografías',
    and: 'y',
    onCommons: 'en Wikimedia Commons.',
    cta: 'Cuéntanos tu proyecto',
    seePacks: 'Ver los packs',
    reply: 'Respondemos en menos de 48 horas.',
    tellUs: 'Cuéntanos qué necesitas.',
    example: 'Ejemplo',
  },
  en: {
    skip: 'Skip to content',
    brandLabel: 'Kumi Works, home',
    menu: 'Menu',
    close: 'Close',
    navLabel: 'Main',
    nav: { services: 'Services', method: 'Method', blog: 'Blog', about: 'About us', contact: 'Contact' },
    switchLabel: 'Español',
    switchTitle: 'Leer esta página en español',
    home: 'Home',
    mallorca: 'Mallorca businesses',
    bookings: 'Bookings',
    tools: 'Tools',
    askMeeting: 'Ask for a free first meeting',
    freeMeeting: 'The first meeting is free. You talk to the person who will do the project.',
    seeWork: 'See real work',
    tagline: 'Software and AI for businesses, working remotely.',
    sections: 'Sections',
    packs: 'Packs',
    legalTitle: 'Legal and social',
    linkedinCompany: 'LinkedIn',
    founder: 'founder',
    askInfo: 'Ask for information',
    seePack: 'See the pack',
    meetBrain: 'Meet AI Brain',
    legal: { legalNotice: 'Legal notice', privacy: 'Privacy', cookies: 'Cookies', openSource: 'Open source' },
    crumbs: 'Breadcrumb',
    photos: 'Photos',
    and: 'and',
    onCommons: 'on Wikimedia Commons.',
    cta: 'Tell us about your project',
    seePacks: 'See the packs',
    reply: 'We reply within 48 hours.',
    tellUs: 'Tell us what you need.',
    example: 'Example',
  },
} as const;
