import { site } from "./site";

export type SitemapEntry = { path: string; priority: number; changefreq?: "weekly" | "monthly" | "yearly" };

const today = () => new Date().toISOString().slice(0, 10);

/** Renders a urlset sitemap from site-relative paths. */
export function renderSitemap(entries: SitemapEntry[]) {
  const urls = entries
    .map((e) => {
      const loc = `${site.url}${e.path === "/" ? "" : e.path}`;
      return `  <url><loc>${loc}</loc><lastmod>${today()}</lastmod><changefreq>${e.changefreq ?? "monthly"}</changefreq><priority>${e.priority}</priority></url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Renders a sitemap index pointing at the given site-relative sitemap paths. */
export function renderSitemapIndex(paths: string[]) {
  const items = paths
    .map((p) => `  <sitemap><loc>${site.url}${p}</loc><lastmod>${today()}</lastmod></sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

const XML = "application/xml";

export function xmlResponse(body: string) {
  return new Response(body, {
    headers: { "Content-Type": `${XML}; charset=utf-8`, "Cache-Control": "public, max-age=0, s-maxage=3600" },
  });
}
