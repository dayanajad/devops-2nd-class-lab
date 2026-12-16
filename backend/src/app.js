// The Express app: every route of the API lives here.
// server.js starts it; the tests import it directly.
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { getInstanceInfo } from './ec2.js';
import { createStore } from './store.js';
import { validateContact } from './validate.js';

const projectsFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data/projects.json');
const startedAt = new Date();

export function createApp(config) {
  const app = express();
  const store = createStore(config.dataDir);

  app.set('trust proxy', config.trustProxy);
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));

  // CORS: browsers only let a page call this API if its origin is allowed.
  const previewOrigin = /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.pages\.dev$/;
  app.use(
    cors({
      origin(origin, done) {
        // No Origin header: curl, health checks, server-to-server. Allow.
        if (!origin) return done(null, true);
        const allowed =
          config.allowedOrigins.includes(origin) || (config.allowPagesPreviews && previewOrigin.test(origin));
        done(null, allowed);
      },
      methods: ['GET', 'POST'],
    }),
  );

  // Limits: 5 contact messages per IP per 15 minutes; 60 cat pets per minute.
  const limit = (windowMs, limitCount, message) =>
    rateLimit({ windowMs, limit: limitCount, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: message } });
  const contactLimit = limit(15 * 60_000, 5, 'Too many messages. Please try again in 15 minutes.');
  const petLimit = limit(60_000, 60, 'The cat needs a short break. Try again in a minute.');

  // --- Health: for load balancers, uptime monitors and you. -----------------
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
  });

  // --- Live status: shown on the site's "how this site runs" panel. ---------
  app.get('/api/status', async (req, res) => {
    const instance = await getInstanceInfo({ enabled: config.useImds });
    res.set('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      service: 'dayana-portfolio-api',
      instance,
      runtime: { node: process.version, platform: `${os.type()} ${os.release()}` },
      startedAt: startedAt.toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      serverTime: new Date().toISOString(),
    });
  });

  // --- Projects: read from data/projects.json (edit that file to update). --
  app.get('/api/projects', async (req, res, next) => {
    try {
      const projects = JSON.parse(await readFile(projectsFile, 'utf8'));
      res.set('Cache-Control', 'public, max-age=300');
      res.json(projects);
    } catch (error) {
      next(error);
    }
  });

  // --- Contact form: saves the message to data/messages.json. --------------
  app.post('/api/contact', contactLimit, async (req, res, next) => {
    const { errors, value, isBot } = validateContact(req.body);
    // Bots fill the hidden "website" field. Pretend it worked, save nothing.
    if (isBot) return res.status(201).json({ ok: true });
    if (errors) return res.status(400).json({ error: 'Please check the form.', fields: errors });
    try {
      const message = { id: randomUUID(), ...value, createdAt: new Date().toISOString() };
      await store.update('messages', [], (messages) => ({ value: [...messages, message], result: null }));
      res.status(201).json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  // --- Read messages (for Dayana only): needs the ADMIN_TOKEN. -------------
  //   curl -H "Authorization: Bearer $ADMIN_TOKEN" https://api.dayana-lab.click/api/messages
  app.get('/api/messages', async (req, res, next) => {
    if (!config.adminToken) return res.status(404).json({ error: 'Not found' });
    const sent = Buffer.from((req.get('authorization') || '').replace(/^Bearer /, ''));
    const expected = Buffer.from(config.adminToken);
    if (sent.length !== expected.length || !timingSafeEqual(sent, expected)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    try {
      res.set('Cache-Control', 'no-store');
      res.json(await store.read('messages', []));
    } catch (error) {
      next(error);
    }
  });

  // --- The cat counter: how many times visitors have petted the cat. -------
  app.get('/api/pets', async (req, res, next) => {
    try {
      const { pets } = await store.read('stats', { pets: 0 });
      res.set('Cache-Control', 'no-store');
      res.json({ pets });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/pets', petLimit, async (req, res, next) => {
    try {
      const pets = await store.update('stats', { pets: 0 }, (stats) => {
        const updated = { ...stats, pets: (stats.pets || 0) + 1 };
        return { value: updated, result: updated.pets };
      });
      res.json({ pets });
    } catch (error) {
      next(error);
    }
  });

  // --- Anything else: 404, and errors become a JSON 500. --------------------
  app.use((req, res) => res.status(404).json({ error: 'Not found' }));
  // eslint-disable-next-line no-unused-vars
  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
    if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' });
    console.error(error);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  });

  return app;
}
