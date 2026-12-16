# Portfolio frontend (React + Vite)

The site at [dayana-lab.click](https://dayana-lab.click), built as static files for **Cloudflare Pages**.
It calls the backend API (see `../backend`) for the live server status, projects, contact form and cat counter, and keeps working when the API is off.

## Run it locally

```bash
cd frontend
cp .env.example .env.local    # points the site at http://localhost:3000
npm install
npm run dev                   # http://localhost:5173
```

Run the backend too (`cd ../backend && npm run dev`) to see the live parts. Without it, the cat sleeps and the page says the API is asleep, which is the intended behaviour.

## Build

```bash
npm run build      # outputs static files to dist/
npm run preview    # serve dist/ locally to check it
```

## Settings

| Variable | Example | Meaning |
|---|---|---|
| `VITE_API_URL` | `https://api.dayana-lab.click` | Where the API lives. No trailing slash. |

`VITE_` variables are baked in **at build time**, so in Cloudflare Pages set it under the project's environment variables before building. Changing it later needs a rebuild.

Cloudflare Pages build settings: root directory `frontend`, build command `npm run build`, output directory `dist`.

## Editing the content

- Words, journey, toolbox, links: [`src/content.js`](src/content.js)
- Optional extras in `content.js`: `resume` (put a PDF in `public/` and set its path) and `onRepeat` (a song you have on repeat, shown in the footer).
- Projects: edit `../backend/data/projects.json` (what the API serves), then copy it to `src/data/projects.fallback.json` (what the site shows when the API is off):

  ```bash
  cp ../backend/data/projects.json src/data/projects.fallback.json
  ```

## Files

```
src/App.jsx               page layout and theme
src/components/Lid.jsx    the first screen: the laptop lid and its stickers
src/components/*.jsx      one file per section
src/lib/api.js            API calls, live status polling
src/index.css             all styles (space grey)
public/_headers           security and cache headers for Cloudflare Pages
public/fonts/             self-hosted fonts (Bricolage Grotesque, Figtree, JetBrains Mono; SIL Open Font License)
```
