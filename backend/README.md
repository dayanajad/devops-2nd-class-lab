# Portfolio API (Node.js + Express)

The backend for [dayana-lab.click](https://dayana-lab.click), meant to run on an AWS EC2 instance at `api.dayana-lab.click`.
It stores data in JSON files in `data/`; there is no database.

## Run it locally

```bash
cd backend
cp .env.example .env     # then edit if you want
npm install
npm run dev              # restarts on file changes; use `npm start` on the server
npm test                 # 9 tests, Node's built-in test runner
```

Check it works:

```bash
curl http://localhost:3000/api/health
```

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/api/health` | `{"status":"ok"}` plus uptime. For health checks and monitors. |
| GET | `/api/status` | Live info for the site's status panel: EC2 region, AZ and instance type (read from the instance metadata service with IMDSv2), Node version, uptime. Off EC2 it reports `"onEc2": false`. |
| GET | `/api/projects` | The project list, from `data/projects.json`. Edit that file to change the projects on the site. |
| POST | `/api/contact` | Saves a contact-form message (`name`, `email`, `message`) to `data/messages.json`. Limited to 5 per visitor per 15 minutes. |
| GET | `/api/messages` | Reads saved messages. Needs `Authorization: Bearer <ADMIN_TOKEN>`; off when `ADMIN_TOKEN` is empty. |
| GET/POST | `/api/pets` | The "pet the cat" counter, saved in `data/stats.json`. |

Read your messages:

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" https://api.dayana-lab.click/api/messages
```

## Settings (environment variables)

All in [`.env.example`](.env.example):

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | Port Node listens on. |
| `ALLOWED_ORIGINS` | localhost:5173 and dayana-lab.click | Sites allowed to call the API from a browser (CORS). |
| `ALLOW_PAGES_PREVIEWS` | `true` | Also allow `*.pages.dev` preview URLs. |
| `ADMIN_TOKEN` | empty | Secret for reading messages. Make one with `openssl rand -hex 32`. |
| `TRUST_PROXY` | empty | Set to `1` if Nginx or another proxy is in front, so rate limits see real visitor IPs. |
| `USE_IMDS` | `true` | Set to `false` on your laptop to skip the EC2 metadata lookup. |
| `DATA_DIR` | `data` | Folder for the JSON files. |

## Things to know when you deploy

- **The API must be served over HTTPS.** The site on Cloudflare Pages is HTTPS, and browsers block calls from an HTTPS page to an `http://` API (mixed content).
- **Instance metadata:** the status panel reads region/AZ/instance type from IMDSv2. Docker containers may need the instance's metadata hop limit raised to 2 to reach it.
- **Data survives restarts** because it's files on disk, but not instance termination. Back up `data/messages.json` if you care about it. `messages.json` and `stats.json` are git-ignored because they hold visitors' emails.
- **Graceful shutdown:** the server finishes in-flight requests on `SIGTERM`, so `systemctl stop` / `docker stop` are clean.
- Requires Node.js 20.12 or newer.

## Files

```
src/server.js     starts the server
src/app.js        all the routes
src/config.js     reads environment variables
src/store.js      the JSON-file "database" (safe writes, one at a time)
src/ec2.js        IMDSv2 lookup of instance facts
src/validate.js   contact form checks
data/projects.json  the projects shown on the site
test/api.test.js  tests
```
