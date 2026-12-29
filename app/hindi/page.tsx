import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCards from "@/components/ServiceCards";
import SectionHeading from "@/components/SectionHeading";
import CallPrompt from "@/components/CallPrompt";
import JsonLd from "@/components/JsonLd";
import TruckRoad from "@/components/TruckRoad";
import { hindiPages } from "@/lib/content";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `हिंदी में सर्विस | ${site.name} – सागर, मकरौनी · कॉल ${site.phones[0].display}`,
  description: `सागर में घर का सामान, पैकर्स एंड मूवर्स, घरसामान पैकिंग, लोडिंग-अनलोडिंग और ट्रांसपोर्ट – सब कुछ हिंदी में। ${site.name}, मकरौनी। अभी कॉल करें ${site.phones[0].display}।`,
  alternates: { canonical: "/hindi", languages: { "hi": "/hindi" } },
  openGraph: {
    title: `हिंदी में मूविंग सर्विस | ${site.name}`,
    description: "सागर में घर का सामान, पैकिंग, लोडिंग, ट्रांसपोर्ट – हिंदी में पूरी जानकारी।",
    url: "/hindi",
    type: "website",
    siteName: site.name,
    locale: "hi_IN",
  },
};

export default function HindiHub() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-4 pt-10">
        <div className="stars" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: "हिंदी पेज" }]} />
          <h1 className="gold-text mt-4 text-3xl font-black leading-tight sm:text-5xl">
            सागर में घर सराने की सर्विस – हिंदी में
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">
            {site.name} – मकरौनी, सागर। घर का सामान, पैकर्स एंड मूवर्स, घरसामान पैकिंग, लोडिंग-अनलोडिंग
            और ट्रांसपोर्ट की पूरी जानकारी हिंदी में। नीचे अपनी सर्विस चुनें, या सीधे कॉल करें{" "}
            <strong className="text-gold">{site.phones[0].display}</strong> – हम आपका सारा काम एक ही टीम से कराते हैं,
            बिना किसी छिपे चार्ज के।
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {hindiPages.map((v) => (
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
            eyebrow="हिंदी में चुनें"
            id="hindi-list-title"
            title="हमारी हिंदी सर्विस पेज"
          />
          <ServiceCards pages={hindiPages} cta="यहाँ देखें" />
          <CallPrompt heading="कुछ और पूछना है?" sub="हिंदी में बात करें – फ्री कोट, साफ कीमत, कॉल या व्हाट्सएप पर।" />
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "होम", path: "/" },
            { name: "हिंदी पेज", path: "/hindi" },
          ]),
        ]}
      />
    </>
  );
}
