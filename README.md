# Jarikre Emamurho: Portfolio

Dark, green-on-black "hacker" portfolio built with Astro. Plain CSS and a little vanilla JS, so it is fast and has no heavy dependencies.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com, click **Add New > Project** and import the repo.
3. Vercel detects Astro automatically. Click **Deploy**.

## Edit your content

Everything lives in `src/data.js`: name, roles, bio, skills, projects and contact links. Replace the placeholder projects with your real ones.

- Colours: change `--green` in `src/styles/global.css`.
- Layout: `src/pages/index.astro`.
- Animations (matrix rain, typing, reveal): `src/scripts/main.js`.
