# Niyathi Gorantla — Portfolio

React + Vite portfolio, built to deploy on Vercel.

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

## Add your photo

Drop a square image at `public/profile.jpg` — it becomes the center node on the landing page. If the file is missing, the center node falls back to an "NG" monogram automatically.

## Structure

- `src/pages/Home.jsx` — landing page with the node graph
- `src/components/NodeGraph.jsx` — center node + peripheral experience nodes + connecting lines
- `src/data/experiences.js` — single source of truth for experiences, projects, and leadership
- `src/pages/Experience.jsx` — detail page for a single node (route: `/experience/:id`)

## Deploy to Vercel

1. Push this folder to a Git repo.
2. Import on Vercel — it auto-detects Vite.
3. `vercel.json` rewrites ensure the client-side routes work on refresh.
