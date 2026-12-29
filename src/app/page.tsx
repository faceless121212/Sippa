import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { HotThisWeek } from "@/components/landing/HotThisWeek";
import { PickASubject } from "@/components/landing/PickASubject";
import { PopularGuides } from "@/components/landing/PopularGuides";
import { Pricing } from "@/components/landing/Pricing";
import { SignupCta } from "@/components/landing/SignupCta";
import { WhySippa } from "@/components/landing/WhySippa";
import { faqs } from "@/data/landing";
import { pricing, siteConfig } from "@/config/site";
import { jsonLd as serializeJsonLd } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const sameAs = siteConfig.socials.map((s) => s.href as string).filter((href) => href.startsWith("http"));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon1.png`,
    ...(sameAs.length ? { sameAs } : {}),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    // Every plan, so AI search answers "how much does Sippa cost?" from the page itself.
    offers: [
      { name: "Free", price: 0 },
      { name: "Sippa Plus, monthly", price: pricing.plusMonthly },
      { name: "Sippa Plus, yearly", price: pricing.plusYearly },
      { name: "Sippa Ultra, monthly", price: pricing.ultraMonthly },
      { name: "Sippa Ultra, yearly", price: pricing.ultraYearly },
    ].map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: String(o.price),
      priceCurrency: pricing.currency,
    })),
    publisher: { "@id": `${siteConfig.url}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="bg-primary text-on-primary sr-only z-50 rounded-lg px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Reveal>
          <PickASubject />
        </Reveal>
        <Reveal>
          <WhySippa />
        </Reveal>
        <Reveal>
          <HotThisWeek />
        </Reveal>
        <Reveal>
          <PopularGuides />
        </Reveal>
        <Reveal>
          <Pricing />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <SignupCta />
        </Reveal>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    </>
  );
}
