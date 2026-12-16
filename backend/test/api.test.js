// Run with: npm test   (uses Node's built-in test runner, no extra packages)
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';

let server;
let base;
let dataDir;

before(async () => {
  dataDir = await mkdtemp(path.join(tmpdir(), 'portfolio-api-'));
  const app = createApp({
    allowedOrigins: ['https://dayana-lab.click'],
    allowPagesPreviews: true,
    dataDir,
    adminToken: 'test-token',
    trustProxy: false,
    useImds: false,
  });
  server = app.listen(0);
  base = `http://localhost:${server.address().port}`;
});

after(async () => {
  server.close();
  await rm(dataDir, { recursive: true, force: true });
});

const post = (url, body) =>
  fetch(`${base}${url}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('health check answers ok', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'ok');
});

test('status reports the runtime and says when it is not on EC2', async () => {
  const body = await (await fetch(`${base}/api/status`)).json();
  assert.equal(body.instance.onEc2, false);
  assert.match(body.runtime.node, /^v\d+/);
  assert.ok(body.uptimeSeconds >= 0);
});

test('projects come from the JSON file', async () => {
  const projects = await (await fetch(`${base}/api/projects`)).json();
  assert.ok(projects.length > 0);
  assert.ok(projects.some((p) => p.featured));
});

test('CORS allows the site and its Pages previews, not strangers', async () => {
  const origin = (o) => fetch(`${base}/api/health`, { headers: { Origin: o } }).then((r) => r.headers.get('access-control-allow-origin'));
  assert.equal(await origin('https://dayana-lab.click'), 'https://dayana-lab.click');
  assert.equal(await origin('https://abc123.dayana-portfolio.pages.dev'), 'https://abc123.dayana-portfolio.pages.dev');
  assert.equal(await origin('https://evil.example'), null);
});

test('contact form rejects bad input with field errors', async () => {
  const res = await post('/api/contact', { name: '', email: 'nope', message: 'hi' });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.deepEqual(Object.keys(body.fields).sort(), ['email', 'message', 'name']);
});

test('contact form saves a message that only the admin can read', async () => {
  const res = await post('/api/contact', { name: 'Recruiter', email: 'hr@example.com', message: 'Would love to chat about a role.' });
  assert.equal(res.status, 201);

  assert.equal((await fetch(`${base}/api/messages`)).status, 401);
  const messages = await (await fetch(`${base}/api/messages`, { headers: { Authorization: 'Bearer test-token' } })).json();
  assert.equal(messages.length, 1);
  assert.equal(messages[0].email, 'hr@example.com');
});

test('honeypot: bots get a 201 but nothing is saved', async () => {
  await post('/api/contact', { name: 'Bot', email: 'bot@example.com', message: 'Buy cheap things now!!', website: 'spam.example' });
  const messages = await (await fetch(`${base}/api/messages`, { headers: { Authorization: 'Bearer test-token' } })).json();
  assert.ok(messages.every((m) => m.name !== 'Bot'));
});

test('petting the cat counts up, even with requests at the same time', async () => {
  const start = (await (await fetch(`${base}/api/pets`)).json()).pets;
  await Promise.all(Array.from({ length: 5 }, () => post('/api/pets', {})));
  const end = (await (await fetch(`${base}/api/pets`)).json()).pets;
  assert.equal(end, start + 5);
});

test('unknown routes return a JSON 404', async () => {
  const res = await fetch(`${base}/api/nope`);
  assert.equal(res.status, 404);
  assert.equal((await res.json()).error, 'Not found');
});
