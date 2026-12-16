// Starts the API. On EC2, run it with `npm start` (or under systemd / pm2).
import { createApp } from './app.js';
import { config } from './config.js';

const app = createApp(config);

const server = app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
  console.log(`Allowed origins: ${config.allowedOrigins.join(', ')}`);
});

// Finish in-flight requests before exiting when systemd or Docker stops us.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down`);
    server.close(() => process.exit(0));
  });
}
