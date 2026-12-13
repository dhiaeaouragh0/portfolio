# Portfolio, Aouragh Dhiaeddine

https://portfolio.dhiae.space. React 18, Vite, Tailwind CSS 4, Motion. French and English.

## Editing content

Every text and project is in `src/app/content.ts`:

- `PROJECTS`: links, image, stack and category of each project.
- `SHOPS`: the stores shown in the SaaS case study.
- `content.fr` / `content.en`: all texts. When you add something in French, add
  it in English too (the `en` object is type-checked against `fr`).

Screenshots go in `public/images/` as `.webp` (1200 px wide is enough).
`node scripts/make-og.cjs` rebuilds `public/og.png`, the picture shown when the
link is shared.

## Running

```
npm install
npm run dev        # http://localhost:5173
./deploy.sh        # build and swap in without downtime
```

`deploy.sh` builds into `dist-new`, swaps it with `dist`, restarts the pm2 app
**portfolio-site** (`server.mjs`, port 4016) and rolls back if the site stops
answering. Nginx Proxy Manager sends portfolio.dhiae.space to
`172.17.0.1:4016`.

The contact form uses EmailJS; its keys are in `.env` (`VITE_EMAILJS_*`).
