import { renderSitemap, xmlResponse, type SitemapEntry } from "@/lib/sitemap-xml";
import { servicePages } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const core: SitemapEntry[] = [
    { path: "/", priority: 1, changefreq: "weekly" },
    { path: "/about", priority: 0.5, changefreq: "yearly" },
    { path: "/contact", priority: 0.6, changefreq: "yearly" },
    { path: "/locations", priority: 0.8, changefreq: "monthly" },
    { path: "/vehicles", priority: 0.8, changefreq: "monthly" },
    { path: "/routes", priority: 0.8, changefreq: "monthly" },
  ];
  const services = servicePages.map((p) => ({ path: `/${p.slug}`, priority: 0.9 }));
  return xmlResponse(renderSitemap([...core, ...services]));
}
