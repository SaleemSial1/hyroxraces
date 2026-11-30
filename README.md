# hyroxraces.com

Independent guide to the HYROX race. Not affiliated with HYROX or Upsolut Sports.

The site is a static [Astro](https://astro.build/) project. Cloudflare Pages builds it from the `main` branch.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | 22 (see `.node-version`) |
| Root directory | `/` |
| Environment variables | none |

No GitHub Actions workflow is required. Pages runs the build on each push to `main`.

## Local

```bash
npm install
npm run dev
```

Production output:

```bash
npm run build
npm run preview
```
