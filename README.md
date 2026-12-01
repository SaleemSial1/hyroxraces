# hyroxraces.com

Independent guide to the HYROX race. Not affiliated with HYROX or Upsolut Sports.

The site is plain HTML and CSS. There is no build step and no Node process.

## Hostinger

Connect the Git repository and deploy with no build command. The repository root is the site.

| Setting | Value |
| --- | --- |
| Hosting | Hostinger shared hosting (Apache) |
| Build command | none |
| Publish directory | `/` (the repository root) |
| Node.js | not used |
| Environment variables | none |

Apache reads `.htaccess` for clean URLs, the custom 404 page, gzip, and cache headers. A folder such as `races/london/excel/index.html` is served at `/races/london/excel/`. A missing path uses `/404.html`.

## Local

Serve this folder with any static file server:

```bash
python3 -m http.server 4321
```

Then open http://127.0.0.1:4321/
