import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCards from "@/components/ServiceCards";
import SectionHeading from "@/components/SectionHeading";
import CallPrompt from "@/components/CallPrompt";
import JsonLd from "@/components/JsonLd";
import TruckRoad from "@/components/TruckRoad";
import { areaPages, pickupPages } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Packers and Movers Locations in Sagar & Nearby Towns | Shyam Packers",
  description:
    "Shyam Packers and Movers serves Sagar, Makronia, Bina, Damoh, Khurai, Rehli, Garhakota and more – house shifting, transport and door-to-door pickup and delivery. Call 92432 00382.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Packers and Movers Locations in Sagar & Nearby Towns | Shyam Packers",
    description: "City, town and door-to-door pickup locations we serve around Sagar, Madhya Pradesh.",
    url: "/locations",
    type: "website",
    siteName: site.name,
  },
};

export default function LocationsHub() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-4 pt-10">
        <div className="stars" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: "Locations We Serve" }]} />
          <h1 className="gold-text mt-4 text-3xl font-black leading-tight sm:text-5xl">
            Packers &amp; Movers Locations Around Sagar
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">
            Based at {site.address.street}, {site.address.locality}, we serve Sagar city and the whole
            surrounding belt — {areaPages.map((a) => a.h1.replace("Packers and Movers in ", "")).slice(0, 6).join(", ")}{" "}
            and nearby towns. Every location includes house shifting, office shifting, goods transport and
            truck rental, with door-to-door pickup available below.
          </p>
        </div>
        <TruckRoad />
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Cities & Towns"
            id="location-list-title"
            title="Where We Work Around Sagar"
          />
          <ServiceCards pages={areaPages} cta="View location" />
        </div>
      </section>

      <section className="px-4 pb-6 pt-2">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Door-to-Door"
            id="pickup-list-title"
            title="Door-to-Door Pickup & Delivery by Town"
            sub="We collect from your address and deliver to your new doorstep — no dropping goods at a depot."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {pickupPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="glass flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-white transition hover:border-gold/70 hover:text-gold"
              >
                {p.label}
              </Link>
            ))}
          </div>
          <CallPrompt heading="Don't see your town?" sub="We cover the whole Sagar belt — call us and we will confirm pickup." />
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations We Serve", path: "/locations" },
          ]),
        ]}
      />
    </>
  );
}
