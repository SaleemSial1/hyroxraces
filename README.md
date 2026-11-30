# hyroxraces.com

Independent guide to the HYROX race. Not affiliated with HYROX or Upsolut Sports.

The site is a static [Astro](https://astro.build/) project. Hostinger shared hosting serves the built files. There is no server process in production.

## Build

```bash
npm install
npm run build
```

`npm run build` writes a fully static site to `dist/`. Upload the **contents** of `dist/` into the domain document root (`public_html` for the main domain), not the `dist` folder itself.

| Setting | Value |
| --- | --- |
| Hosting | Hostinger shared hosting (Apache) |
| Node.js for the build | 22 (see `.node-version`) |
| Build command | `npm run build` |
| Upload | everything inside `dist/` |
| Environment variables | none |

Apache reads `dist/.htaccess` (copied from `public/.htaccess`) for clean URLs, the custom 404 page, gzip, and cache headers. A folder such as `about/index.html` is served at `/about/`. A missing path uses `/404.html`.

You can build on your own computer and upload `dist/` with the Hostinger file manager or FTP. If the hPanel Node.js app is used only to run the build, the public directory should still be the static `dist` output, not a long-running Node server.

## Local

```bash
npm install
npm run dev
```

The dev server listens on port 4321.

Production output:

```bash
npm run build
npm run preview
```
