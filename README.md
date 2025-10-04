# gks11 — Web + Desktop

- Web (Vite React) with in-app browser and chart at `/gks-chart/index.html`.
- Desktop (Electron) uses `<webview>` for better site compatibility.

## Scripts
```bash
npm ci
npm run dev         # start Vite (web)
npm run electron    # start Electron (in another terminal)
npm run build       # build web to dist/
npm run dist:electron  # build installer
```

## Netlify
- `netlify.toml` already set (NODE_VERSION=20, SPA redirects).
- Connect repo to Netlify. Push to `main` → auto deploy.
- Or set GitHub Secrets and use `.github/workflows/netlify.yml`:
  - `NETLIFY_AUTH_TOKEN`
  - `NETLIFY_SITE_ID`

## Chart
Put your chart HTML as-is into `public/gks-chart/index.html` (already included from your upload).
