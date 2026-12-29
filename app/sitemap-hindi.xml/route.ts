import { renderSitemap, xmlResponse } from "@/lib/sitemap-xml";
import { hindiPages } from "@/lib/content";
import type { SitemapEntry } from "@/lib/sitemap-xml";

export const dynamic = "force-static";

export function GET() {
  const entries: SitemapEntry[] = [
    { path: "/hindi", priority: 0.8 },
    ...hindiPages.map((p) => ({ path: `/${p.slug}`, priority: 0.8 })),
  ];
  return xmlResponse(renderSitemap(entries));
}
