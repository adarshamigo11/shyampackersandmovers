import { renderSitemap, xmlResponse } from "@/lib/sitemap-xml";
import { vehiclePages } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const entries = vehiclePages.map((p) => ({ path: `/${p.slug}`, priority: 0.7 }));
  return xmlResponse(renderSitemap(entries));
}
