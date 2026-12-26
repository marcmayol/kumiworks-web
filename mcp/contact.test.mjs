import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { clientKey, contactHandler, smtpSender } from './contact.mjs';

const ok = { nombre: 'Ana', correo: 'ana@example.com', mensaje: 'Necesito una web' };

async function start(t, opts = {}) {
  const sent = [];
  const send = 'send' in opts ? opts.send : async (m) => sent.push(m);
  const server = createServer(contactHandler({ ...opts, send }));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(() => server.close());
  const post = (body, headers = {}) =>
    fetch(`http://127.0.0.1:${server.address().port}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://kumiworks.dev', 'X-Real-IP': '203.0.113.1', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });
  return { post, sent, url: `http://127.0.0.1:${server.address().port}` };
}

test('envía un mensaje válido a la dirección fija', async (t) => {
  const { post, sent } = await start(t);
  assert.equal((await post({ ...ok, to: 'otro@example.com' })).status, 200);
  assert.equal(sent[0].to, 'hola@kumiworks.dev');
  assert.deepEqual(sent[0].replyTo, { name: 'Ana', address: 'ana@example.com' });
  assert.match(sent[0].text, /Necesito una web/);
});

test('rechaza campos malos y pide teléfono solo para llamar', async (t) => {
  const { post, sent } = await start(t);
  const r = await post({ ...ok, correo: 'a@b.com, c@d.com' });
  assert.equal(r.status, 422);
  assert.deepEqual((await r.json()).fields, ['correo']);
  assert.equal((await post({ ...ok, nombre: ' \n ' })).status, 422);
  assert.deepEqual((await (await post({ ...ok, preferencia: 'llamada' })).json()).fields, ['telefono']);
  assert.equal((await post({ ...ok, preferencia: 'llamada', telefono: '+34 600 000 000' })).status, 200);
  assert.equal(sent.length, 1);
});

test('quita los saltos de línea de lo que va en cabeceras', async (t) => {
  const { post, sent } = await start(t);
  await post({ ...ok, nombre: 'Ana\r\nBcc: x@example.com', empresa: 'A\nB' });
  assert.doesNotMatch(sent[0].subject + sent[0].replyTo.name, /[\r\n]/);
});

test('trampa, origen ajeno, tipo, JSON roto y tamaño', async (t) => {
  const { post, sent } = await start(t);
  assert.equal((await post({ ...ok, web: 'spam' })).status, 400);
  assert.equal((await post(ok, { Origin: 'https://otra.example' })).status, 403);
  assert.equal((await post(ok, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await post('{')).status, 400);
  assert.equal((await post({ ...ok, mensaje: 'x'.repeat(20000) })).status, 413);
  assert.equal(sent.length, 0);
});

test('cada visitante tiene su límite, y caduca en una hora', async (t) => {
  let time = 0;
  const { post } = await start(t, { now: () => time });
  for (let i = 0; i < 5; i++) assert.equal((await post(ok)).status, 200);
  const r = await post(ok);
  assert.equal(r.status, 429);
  assert.equal(r.headers.get('retry-after'), '3600');
  assert.equal((await post(ok, { 'X-Real-IP': '203.0.113.2' })).status, 200);
  time = 3600e3;
  assert.equal((await post(ok)).status, 200);
});

test('corta las peticiones repetidas aunque no sean válidas', async (t) => {
  const { post, sent } = await start(t);
  for (let i = 0; i < 30; i++) assert.equal((await post('{')).status, 400);
  assert.equal((await post(ok)).status, 429);
  assert.equal((await post(ok, { 'X-Real-IP': '203.0.113.2' })).status, 200);
  assert.equal(sent.length, 1);
});

test('GET dice si el formulario puede enviar, sin enviar nada', async (t) => {
  const { url, sent } = await start(t);
  assert.equal((await fetch(url)).status, 405);
  assert.equal(sent.length, 0);
  assert.equal((await fetch((await start(t, { send: null })).url)).status, 503);
});

test('límite global', async (t) => {
  const { post } = await start(t);
  for (let i = 0; i < 60; i++) assert.equal((await post(ok, { 'X-Real-IP': `198.51.100.${i}` })).status, 200);
  assert.equal((await post(ok, { 'X-Real-IP': '198.51.100.99' })).status, 429);
});

test('si falla el SMTP o no hay credenciales, no dice que se envió', async (t) => {
  const bad = await start(t, { send: async () => { throw Object.assign(new Error('secreto'), { code: 'EAUTH' }); } });
  const r = await bad.post(ok);
  assert.equal(r.status, 502);
  assert.doesNotMatch(await r.text(), /secreto/);
  assert.equal(smtpSender({}), null);
  assert.equal((await (await start(t, { send: null })).post(ok)).status, 503);
});

test('no acumula envíos pendientes', async (t) => {
  const free = [];
  const { post } = await start(t, { send: () => new Promise((r) => free.push(r)) });
  const waiting = [post(ok), post(ok), post(ok)];
  while (free.length < 3) await new Promise((r) => setTimeout(r, 5));
  assert.equal((await post(ok)).status, 503);
  free.forEach((r) => r());
  for (const r of await Promise.all(waiting)) assert.equal(r.status, 200);
});

test('agrupa IPv6 por /64', () => {
  assert.equal(clientKey('2001:db8:0:1::5'), clientKey('2001:db8::1:aaaa:0:0:1'));
  assert.notEqual(clientKey('2001:db8:0:1::5'), clientKey('2001:db8:0:2::5'));
  assert.equal(clientKey('::ffff:203.0.113.1'), '203.0.113.1');
});
