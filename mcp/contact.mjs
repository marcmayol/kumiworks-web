// Formulario de contacto (POST /api/contact): valida, limita y envía por SMTP. No guarda ni registra el contenido.
import nodemailer from 'nodemailer';
import { z } from 'zod';

const TO = 'hola@kumiworks.dev';
const ORIGINS = ['https://kumiworks.dev', ...(process.env.CONTACT_DEV_ORIGIN ? [process.env.CONTACT_DEV_ORIGIN] : [])];
const HOUR = 3600e3;
const MAX_BODY = 16 * 1024;
const PER_IP = 5;
const TOTAL = 60;
const MAX_SENDING = 3;
const WINDOW = 600e3; // cada cuánto se olvidan las IP caducadas
const TRIES = 30; // peticiones por IP y ventana, válidas o no
const BODY_TIMEOUT = 10e3;

const line = (max) =>
  z
    .string()
    .max(max)
    .transform((s) => s.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ').trim());

const Message = z
  .object({
    nombre: line(100).pipe(z.string().min(1)),
    correo: z.string().trim().max(200).pipe(z.email()),
    empresa: line(150).default(''),
    pack: z.enum(['', 'diagnosis', 'build', 'ai']).default(''),
    mensaje: z.string().trim().min(1).max(5000),
    preferencia: z.enum(['correo', 'llamada', 'videollamada']).default('correo'),
    telefono: line(30).default(''),
    lang: z.enum(['es', 'en']).default('es'),
    web: z.string().max(500).default(''), // trampa: las personas no ven este campo
  })
  .refine((m) => m.preferencia !== 'llamada' || /\d{6}/.test(m.telefono.replace(/\D/g, '')), { path: ['telefono'] });

/** En IPv6 cada cliente suele tener un /64 entero: se cuenta el bloque, no la dirección. */
export const clientKey = (ip = '') => {
  const v4 = ip.match(/^(?:::ffff:)?(\d+\.\d+\.\d+\.\d+)$/i);
  if (v4) return v4[1];
  const [head, tail] = ip.toLowerCase().split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const full = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return full.slice(0, 4).map((h) => h.replace(/^0+(?=.)/, '')).join(':');
};

const readJson = async (req) => {
  if (Number(req.headers['content-length']) > MAX_BODY) throw Object.assign(new Error('too large'), { status: 413 });
  const timer = setTimeout(() => req.destroy(), BODY_TIMEOUT);
  let size = 0;
  const chunks = [];
  try {
    for await (const c of req) {
      size += c.length;
      if (size > MAX_BODY) throw Object.assign(new Error('too large'), { status: 413 });
      chunks.push(c);
    }
  } finally {
    clearTimeout(timer);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
};

/** Devuelve la función de envío, o null si faltan las credenciales. */
export const smtpSender = (env = process.env) => {
  if (!env.SMTP_USER || !env.SMTP_PASS) return null;
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST ?? 'smtp.dondominio.com',
    port: Number(env.SMTP_PORT ?? 587),
    secure: false,
    requireTLS: true,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  return (mail) => transport.sendMail(mail);
};

export const toMail = (m) => ({
  from: { name: 'Web de Kumi Works', address: TO },
  to: TO,
  replyTo: { name: m.nombre, address: m.correo },
  subject: `Web: ${m.empresa || m.nombre}${m.pack ? ` (${m.pack})` : ''}`,
  text: [
    `Nombre: ${m.nombre}`,
    `Empresa: ${m.empresa || '-'}`,
    `Correo: ${m.correo}`,
    `Prefiere: ${m.preferencia}${m.telefono ? `, ${m.telefono}` : ''}`,
    `Pack: ${m.pack || '-'}`,
    `Idioma: ${m.lang}`,
    '',
    m.mensaje,
  ].join('\n'),
});

export function contactHandler({ send, now = Date.now }) {
  // shortcut: límites en memoria, se pierden al reiniciar; pasar a un almacén si hay más de un contenedor
  let recent = [];
  let sending = 0;
  let tries = new Map();
  // La política de privacidad promete 70 minutos como máximo: una hora y lo que tarde esta limpieza
  setInterval(() => {
    tries = new Map();
    recent = recent.filter((r) => now() - r.at < HOUR);
  }, WINDOW).unref();

  return async (req, res) => {
    const reply = (status, body, headers = {}) =>
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers }).end(JSON.stringify(body));

    // GET sirve para comprobar el despliegue: 405 si puede enviar, 503 si faltan las credenciales
    if (req.method === 'GET' && !send) return reply(503, { error: 'unavailable' });
    if (req.method !== 'POST') return reply(405, { error: 'method' }, { Allow: 'POST' });
    if (!ORIGINS.includes(req.headers.origin)) return reply(403, { error: 'origin' });
    if (!/^application\/json\b/i.test(req.headers['content-type'] ?? '')) return reply(415, { error: 'type' });

    // Caddy sobrescribe X-Real-IP; el puerto del contenedor no se publica.
    const ip = clientKey(req.headers['x-real-ip'] ?? req.socket.remoteAddress);
    const n = (tries.get(ip) ?? 0) + 1;
    if (n > TRIES || (n === 1 && tries.size >= 10000)) return reply(429, { error: 'limit' }, { 'Retry-After': '600', Connection: 'close' });
    tries.set(ip, n);

    let raw;
    try {
      raw = await readJson(req);
    } catch (e) {
      return reply(e.status ?? 400, { error: 'body' }, { Connection: 'close' });
    }
    const parsed = Message.safeParse(raw);
    if (!parsed.success) return reply(422, { error: 'fields', fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0] ?? '')))] });
    // Un autocompletado también puede rellenar la trampa: no se finge el envío, la web ofrece el correo
    if (parsed.data.web) return reply(400, { error: 'trap' });
    if (!send || sending >= MAX_SENDING) return reply(503, { error: 'unavailable' }, { 'Retry-After': '60' });

    recent = recent.filter((r) => now() - r.at < HOUR);
    if (recent.length >= TOTAL || recent.filter((r) => r.ip === ip).length >= PER_IP) return reply(429, { error: 'limit' }, { 'Retry-After': '3600' });
    recent.push({ ip, at: now() });

    sending++;
    try {
      await send(toMail(parsed.data));
      reply(200, { ok: true });
    } catch (e) {
      console.error('contacto: fallo SMTP', e?.code ?? 'sin código');
      reply(502, { error: 'send' });
    } finally {
      sending--;
    }
  };
}
