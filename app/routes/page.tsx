import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCards from "@/components/ServiceCards";
import SectionHeading from "@/components/SectionHeading";
import CallPrompt from "@/components/CallPrompt";
import JsonLd from "@/components/JsonLd";
import TruckRoad from "@/components/TruckRoad";
import { routePages } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Intercity Packers and Movers from Sagar | Routes – Shyam Packers",
  description:
    "Door-to-door packers and movers from Sagar to Bhopal, Indore, Jabalpur, Gwalior, Nagpur, Delhi, Mumbai and more. Dedicated or shared trucks, clear pricing. Call 92432 00382.",
  alternates: { canonical: "/routes" },
  openGraph: {
    title: "Intercity Packers and Movers from Sagar | Shyam Packers and Movers",
    description: "Sagar to Bhopal, Indore, Jabalpur, Delhi, Mumbai and other intercity moving and goods transport routes.",
    url: "/routes",
    type: "website",
    siteName: site.name,
  },
};

export default function RoutesHub() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-4 pt-10">
        <div className="stars" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: "Intercity Routes" }]} />
          <h1 className="gold-text mt-4 text-3xl font-black leading-tight sm:text-5xl">
            Packers &amp; Movers Routes from Sagar
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">
            We run regular door-to-door moves from Sagar to cities across Madhya Pradesh and India.
            Every route includes packing, loading, safe transport and unloading — on a dedicated truck
            or shared space to suit your budget. Select a route or call{" "}
            <strong className="text-gold">{site.phones[0].display}</strong> for your destination.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {routePages.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                className="glass rounded-full px-3 py-1.5 font-semibold text-white/85 hover:border-gold/70 hover:text-gold"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
        <TruckRoad />
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Popular Routes"
            id="route-list-title"
            title="Sagar to Other Cities – Moving & Transport"
          />
          <ServiceCards pages={routePages} cta="View route" />
          <CallPrompt heading="Going somewhere else?" sub="We move across all of India — tell us your route for a quote." />
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Intercity Routes", path: "/routes" },
          ]),
        ]}
      />
    </>
  );
}
