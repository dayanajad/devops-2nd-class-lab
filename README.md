# dayana-lab.click: my portfolio

My portfolio website, built as a two-tier deployment for my DevOps class.

| Part | Folder | Tech | Hosted on |
|---|---|---|---|
| Frontend | [`frontend/`](frontend) | React + Vite (static files) | Cloudflare Pages · `dayana-lab.click` |
| Backend | [`backend/`](backend) | Node.js + Express, JSON files for data | AWS EC2 · `api.dayana-lab.click` |

```
Browser ──► Cloudflare Pages (React build)
   │
   └── HTTPS fetch ──► api.dayana-lab.click ──► EC2: Node.js + Express ──► data/*.json
```

The site shows a live status panel from the backend (EC2 region, AZ, uptime, round-trip time). When the EC2 instance is off, the site keeps working and says the API is asleep.

## Run everything locally

```bash
# terminal 1
cd backend && cp .env.example .env && npm install && npm run dev

# terminal 2
cd frontend && cp .env.example .env.local && npm install && npm run dev
```

Open http://localhost:5173. Each folder's README has the details.
