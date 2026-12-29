import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallButton from "@/components/CallButton";
import CallPrompt from "@/components/CallPrompt";
import FaqList from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import TruckRoad from "@/components/TruckRoad";
import Icon from "@/components/Icon";
import { allPages, getPage, kindMeta, servicePages, steps, stepsHi } from "@/lib/content";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site, waHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPage(params.slug);
  if (!p) return {};
  const url = `/${p.slug}`;
  const isHi = p.lang === "hi";
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.keywords,
    alternates: {
      canonical: url,
      // Signal the page language to search engines (Hindi + an x-default to the canonical).
      languages: isHi ? { "hi": url, "x-default": url } : undefined,
    },
    openGraph: {
      type: "website",
      url,
      title: p.title,
      description: p.description,
      siteName: site.name,
      locale: isHi ? "hi_IN" : "en_IN",
      images: [{ url: p.image, width: 1536, height: 1024, alt: p.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.image] },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = getPage(params.slug);
  if (!p) notFound();

  const isHi = p.lang === "hi";
  const meta = kindMeta[p.kind];
  const parent = meta.label;
  const parentPath = meta.path;
  // Silo internal linking: link same-kind siblings first, then a cross-group cluster.
  const related = allPages.filter((x) => x.kind === p.kind && x.slug !== p.slug).slice(0, 12);
  const otherGroup =
    p.kind === "service" ? allPages.filter((x) => x.kind === "area").slice(0, 4) : servicePages.slice(0, 4);
  const processSteps = isHi ? stepsHi : steps;

  // Localised UI chrome so Hindi pages read fully in Devanagari while English stays unchanged.
  const t = isHi
    ? {
        quickAnswer: "सीधा जवाब",
        subtitle: `${site.name} · मकरौनी, सागर`,
        whatYouGet: "आपको क्या मिलेगा",
        whyChoose: `${p.label} – श्याम से क्यों कराएँ`,
        trustedHeading: `श्याम पैकर्स एंड मूवर्स – भरोसेमंद ${p.label}`,
        trustedBody:
          "मकरौनी, सागर में स्थित हमारी टीम तजर्बेकार स्टाफ, क्वालिटी पैकिंग मटीरियल और अच्छी गाड़ियों के साथ आपका सामान सुरक्षित ले जाती है। साफ कीमत और समय पर डिलीवरी के लिए हम सागर और आसपास के परिवारों और दुकानदारों की पसंद हैं।",
        trustedCall: `फ्री कोट के लिए अभी कॉल करें ${site.phones[0].display} पर, या अपनी ज़रूरत बताने के लिए व्हाट्सएप पर मैसेज करें।`,
        howItWorks: "प्रक्रिया",
        processTitle: "आसान 4 स्टेप",
        faqEyebrow: "सवाल-जवाब",
        faqTitle: `${p.label} – अक्सर पूछे जाने वाले सवाल`,
        exploreTitle: "श्याम पैकर्स एंड मूवर्स और भी देखें",
        bookHeading: `${p.label} बुक करें – आज ही कॉल करें`,
        bookSub: "फ्री कोट · साफ कीमत · कॉल या व्हाट्सएप",
        readyCall: "सामान सराना है? श्याम पैकर्स एंड मूवर्स को कॉल करें",
        whatsapp: "व्हाट्सएप पर मैसेज करें",
        waMsg: `नमस्ते श्याम पैकर्स एंड मूवर्स, मुझे ${p.label} के लिए कोट चाहिए।`,
      }
    : {
        quickAnswer: "Quick Answer",
        subtitle: `${site.name} · Makronia, Sagar`,
        whatYouGet: "What You Get",
        whyChoose: `${p.label} — Why Choose Shyam`,
        trustedHeading: `Trusted ${p.label.toLowerCase()} by Shyam Packers and Movers`,
        trustedBody:
          "Based in Makronia, Sagar, we deliver professional services with trained staff, quality packing material and well-maintained vehicles. Our transparent pricing and careful handling make us the preferred choice for families and businesses across Sagar, Madhya Pradesh.",
        trustedCall: `Call ${site.phones[0].display} for a free quote or WhatsApp us to discuss your requirement.`,
        howItWorks: "How It Works",
        processTitle: "Simple 4-Step Process",
        faqEyebrow: "FAQ",
        faqTitle: `${p.label} — Frequently Asked Questions`,
        exploreTitle: "Explore More from Shyam Packers and Movers",
        bookHeading: `Book ${p.label.toLowerCase()} today`,
        bookSub: "Free quote · clear pricing · call or WhatsApp",
        readyCall: "Ready to move? Call Shyam Packers and Movers",
        whatsapp: "WhatsApp Us",
        waMsg: `Hello Shyam Packers and Movers, I need a quote for ${p.label.toLowerCase()}.`,
      };

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-2 pt-8 sm:pt-12">
        <div className="stars" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: parent, path: parentPath }, { name: p.label }]} />
          <div className="mt-5 flex items-start gap-4">
            <span className="btn-gold hidden h-14 w-14 shrink-0 place-items-center rounded-2xl sm:grid">
              <Icon name={p.icon} className="h-7 w-7" />
            </span>
            <div>
              <h1 className="gold-text text-3xl font-black leading-tight sm:text-5xl">{p.h1}</h1>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-white/70">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 max-w-3xl space-y-3 text-base text-white/85 sm:text-lg">
            {p.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          {/* AEO/GEO direct-answer block: concise, self-contained, easy for AI and featured snippets to lift */}
          {p.answer && (
            <div className="mt-5 max-w-3xl rounded-2xl border border-gold/40 bg-white/[0.06] p-5 shadow-[0_0_30px_rgba(255,200,61,0.08)]">
              <p className="text-xs font-black uppercase tracking-wider text-gold">{t.quickAnswer}</p>
              <p className="mt-1.5 text-base text-white/90">{p.answer}</p>
            </div>
          )}

          {/* SEO-optimised hero image for the service/area page */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_0_40px_rgba(255,200,61,0.15)]">
            <Image
              src={p.image}
              alt={p.imageAlt}
              width={1200}
              height={675}
              priority
              sizes="(min-width:1024px) 1200px, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CallButton pulse className="w-full sm:w-auto" />
            <a
              href={waHref(t.waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold/50 px-6 py-4 text-lg font-bold hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
              {t.whatsapp}
            </a>
          </div>
        </div>
        <TruckRoad />
      </section>

      <section aria-labelledby="highlights-title" className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.whatYouGet} id="highlights-title" title={t.whyChoose} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h) => (
              <li key={h.title} className="glass rounded-2xl p-5">
                <CheckCircle2 className="h-6 w-6 text-gold" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">{h.title}</h3>
                <p className="mt-1.5 text-sm text-white/75">{h.text}</p>
              </li>
            ))}
          </ul>

          {/* Secondary SEO image in highlights section */}
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-gold/30 shadow-lg">
              <Image
                src={p.image}
                alt={`${p.label} – ${p.imageAlt}`}
                width={600}
                height={400}
                sizes="(min-width:1024px) 50vw, 100vw"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{t.trustedHeading}</h3>
              <p className="mt-3 text-white/80">{t.trustedBody}</p>
              <p className="mt-3 text-white/80">
                {isHi ? (
                  t.trustedCall
                ) : (
                  <>
                    Call <strong className="text-gold">{site.phones[0].display}</strong> for a free quote or
                    WhatsApp us to discuss your requirement.
                  </>
                )}
              </p>
            </div>
          </div>

          <CallPrompt heading={t.bookHeading} sub={t.bookSub} />
        </div>
      </section>

      <section aria-labelledby="steps-title" className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.howItWorks} id="steps-title" title={t.processTitle} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="glass relative rounded-2xl p-6 pt-9">
                <span className="btn-gold absolute -top-5 left-5 grid h-10 w-10 place-items-center rounded-full text-lg font-black">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow={t.faqEyebrow} id="faq-title" title={t.faqTitle} center />
          <FaqList faqs={p.faqs} />
        </div>
      </section>

      <section aria-labelledby="related-title" className="px-4 pb-16 pt-6">
        <div className="mx-auto max-w-6xl">
          <h2 id="related-title" className="text-xl font-extrabold sm:text-2xl">
            {t.exploreTitle}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {[...related, ...otherGroup].map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/${x.slug}`}
                  className="glass inline-block rounded-full px-4 py-2 text-sm font-semibold hover:border-gold/70 hover:text-gold"
                >
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
          <CallPrompt heading={t.readyCall} />
        </div>
      </section>

      <JsonLd
        data={[
          serviceSchema(p),
          breadcrumbSchema([
            { name: isHi ? "होम" : "Home", path: "/" },
            { name: parent, path: parentPath },
            { name: p.label, path: `/${p.slug}` },
          ]),
          faqSchema(p.faqs),
        ]}
      />
    </>
  );
}
