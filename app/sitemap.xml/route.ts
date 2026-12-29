import { renderSitemapIndex, xmlResponse } from "@/lib/sitemap-xml";

export const dynamic = "force-static";

const children = [
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-vehicles.xml",
  "/sitemap-routes.xml",
  "/sitemap-hindi.xml",
];

export function GET() {
  return xmlResponse(renderSitemapIndex(children));
}
