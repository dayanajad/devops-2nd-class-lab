// All settings come from environment variables, so the same code runs on
// your laptop and on EC2. Copy .env.example to .env to change them locally.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Load backend/.env if it exists (Node's built-in loader, no dotenv needed).
const envFile = path.join(root, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const list = (value, fallback) =>
  (value ?? fallback)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const config = {
  port: Number(process.env.PORT) || 3000,
  // Only these websites may call the API from a browser (CORS).
  allowedOrigins: list(
    process.env.ALLOWED_ORIGINS,
    'http://localhost:5173,https://dayana-lab.click,https://www.dayana-lab.click,https://portfolio.dayana-lab.click',
  ),
  // Also allow Cloudflare Pages preview links like https://abc123.my-project.pages.dev
  allowPagesPreviews: process.env.ALLOW_PAGES_PREVIEWS !== 'false',
  // Where the JSON "database" files live.
  dataDir: path.resolve(root, process.env.DATA_DIR || 'data'),
  // Secret for GET /api/messages. Leave empty to turn that endpoint off.
  adminToken: process.env.ADMIN_TOKEN || '',
  // Set to 1 when Nginx (or another proxy) sits in front of Node, so rate
  // limiting sees the visitor's real IP instead of the proxy's.
  trustProxy: process.env.TRUST_PROXY ? Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY : false,
  // Set to false off EC2 to skip the instance metadata lookup.
  useImds: process.env.USE_IMDS !== 'false',
};
