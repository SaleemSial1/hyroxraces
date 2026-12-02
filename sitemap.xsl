<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Sitemap | Hyrox Races</title>
        <style>
          body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color: #1a1a1a; margin: 0; padding: 24px 16px 48px; line-height: 1.5; }
          main { max-width: 860px; margin: 0 auto; }
          h1 { font-size: 1.6rem; margin: 0 0 8px; }
          p { margin: 0 0 16px; }
          table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
          th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #ddd; vertical-align: top; }
          th { background: #f2f2f2; }
          td:last-child { white-space: nowrap; }
          a { color: #0b5fff; }
          .note { color: #555; font-size: 0.9rem; margin-top: 16px; }
        </style>
      </head>
      <body>
        <main>
          <h1>hyroxraces.com sitemap</h1>
          <p>This sitemap lists <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> pages for search engines. The table below shows the same pages for people.</p>
          <table>
            <thead>
              <tr><th>Page</th><th>Last modified</th></tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
          <p class="note">hyroxraces.com is an independent guide and is not affiliated with, endorsed by, or sponsored by HYROX or Upsolut Sports.</p>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
