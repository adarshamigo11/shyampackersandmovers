import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCards from "@/components/ServiceCards";
import SectionHeading from "@/components/SectionHeading";
import CallPrompt from "@/components/CallPrompt";
import JsonLd from "@/components/JsonLd";
import TruckRoad from "@/components/TruckRoad";
import { vehiclePages } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Truck & Tempo On Rent in Sagar | 8 to 22 Feet Vehicles – Shyam Packers",
  description:
    "Rent the right truck in Sagar – 8 ft mini tempo to 22 ft containers, open-body and closed-body vehicles for house shifting and goods transport. Call 92432 00382.",
  alternates: { canonical: "/vehicles" },
  openGraph: {
    title: "Truck & Tempo On Rent in Sagar | Shyam Packers and Movers",
    description: "8 to 22 feet trucks, open-body and closed-body vehicles on rent in Sagar for local and intercity moving.",
    url: "/vehicles",
    type: "website",
    siteName: site.name,
  },
};

export default function VehiclesHub() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-4 pt-10">
        <div className="stars" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: "Vehicles on Rent" }]} />
          <h1 className="gold-text mt-4 text-3xl font-black leading-tight sm:text-5xl">
            Trucks &amp; Tempo On Rent in Sagar (8 ft to 22 ft)
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">
            From a small 8 ft mini pickup to a 22 ft container, {site.name} keeps well-maintained
            open-body and closed-body vehicles for house shifting, shop relocation and goods transport —
            within Sagar, to nearby towns and across India. Pick a size below or call{" "}
            <strong className="text-gold">{site.phones[0].display}</strong> and we will recommend the right vehicle.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {vehiclePages.map((v) => (
              <Link
                key={v.slug}
                href={`/${v.slug}`}
                className="glass rounded-full px-3 py-1.5 font-semibold text-white/85 hover:border-gold/70 hover:text-gold"
              >
                {v.label}
              </Link>
            ))}
          </div>
        </div>
        <TruckRoad />
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Choose Your Vehicle"
            id="vehicle-list-title"
            title="Vehicle Sizes, Capacity & Rental Options"
          />
          <ServiceCards pages={vehiclePages} cta="See this vehicle" />
          <CallPrompt heading="Not sure which truck you need?" sub="Tell us your load — we recommend the size and quote on the call." />
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Vehicles on Rent", path: "/vehicles" },
          ]),
        ]}
      />
    </>
  );
}
