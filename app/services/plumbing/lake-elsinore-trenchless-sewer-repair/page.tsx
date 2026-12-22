import { TrenchlessCityPage } from "@/components/TrenchlessCityPage";
import Script from "next/script";
import type { Metadata } from "next";
import { trenchlessCityBySlug } from "@/data/trenchlessCities";
import { approvedPricing } from "@/data/trenchlessCluster";

const city = trenchlessCityBySlug["lake-elsinore"];
const path = "/services/plumbing/lake-elsinore-trenchless-sewer-repair";

export const metadata: Metadata = {
  title: "Trenchless Sewer Repair Lake Elsinore, CA | Pipe Bursting",
  description:
    "Trenchless sewer repair and pipe bursting in Lake Elsinore, CA. Camera inspection first, written estimate before work begins. CSLB #1073177. Call (951) 246-4337.",
  openGraph: {
    title:
      "Trenchless Sewer Repair & Pipe Bursting in Lake Elsinore, CA | Gardner Plumbing Co.",
    description:
      "No-dig sewer repair and pipe bursting for Lake Elsinore homes. We camera the line first, then recommend a method. Written estimate. No trip fee on scheduled visits. After-hours emergency dispatch fees may apply.",
    url: `https://gardnerplumbingco.com${path}`,
    images: ["/gardner_logo.webp"],
  },
  alternates: { canonical: path },
};

// FAQ text mirrors components/TrenchlessCityPage.tsx, which builds the same
// five questions from the shared template plus this city's local concern.
const faqs = [
  { question: city.localConcern.question, answer: city.localConcern.answer },
  {
    question: `What does trenchless sewer work cost in ${city.name}?`,
    answer: `Our published figures apply across the service area: a sewer camera inspection runs ${approvedPricing.cameraInspection}, trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}, and conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot} — typically ${approvedPricing.traditionalReplacementProject} for a complete residential line. Pipe bursting is quoted per project rather than from a standard rate, because depth, access pit placement, surface restoration, and permits move the number more than footage alone does. Your own figure comes in writing after the camera inspection, and a scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: `Does trenchless really mean no digging in ${city.name}?`,
    answer:
      "No, and a contractor promising zero digging is overselling it. Trenchless confines the excavation to compact access pits — normally one near the house and one near the connection point — instead of a trench running the length of the lateral. On a typical residential run that is a few square feet of disturbed ground rather than the whole yard, which usually leaves driveways, patios, and mature landscaping untouched. But the pits are real excavation and they are part of every trenchless job.",
  },
  {
    question: "Do I need a permit for sewer work here?",
    answer: `In most Riverside County jurisdictions sewer lateral replacement is permitted work, and many cities require an inspection before the trench or pits are backfilled. Requirements differ between cities, so we confirm what applies at your ${city.name} address rather than generalising. We coordinate the permit and schedule the inspection where required, and the fee appears as a separate pass-through line on your quote rather than being folded into labour.`,
  },
  {
    question: "How soon can someone come out?",
    answer: `An actively backing-up main line is an emergency and we dispatch 24/7, every day of the year. A camera inspection or an estimate visit for a line that is draining but behaving oddly gets scheduled normally. ${city.name} is ${city.dispatch}, so same-day availability depends on current call volume — call (951) 246-4337 and we will tell you honestly what we can do.`,
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  {
    name: "Trenchless Sewer Repair",
    url: "/services/plumbing/trenchless-sewer-repair",
  },
  { name: `Trenchless Sewer Repair in ${city.name}`, url: path },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbs.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `https://gardnerplumbingco.com${item.url}`,
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Trenchless Sewer Repair in ${city.name}`,
  description: `Trenchless sewer repair and pipe bursting for residential properties in ${city.name}, California. Camera inspection establishes pipe material, fault location and grade before a method is recommended.`,
  provider: {
    "@type": "Plumber",
    name: "Gardner Plumbing Company",
    telephone: "+1-951-246-4337",
    url: "https://gardnerplumbingco.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "30714 Wealth St",
      addressLocality: "Murrieta",
      addressRegion: "CA",
      postalCode: "92563",
      addressCountry: "US",
    },
  },
  areaServed: {
    "@type": "City",
    name: `${city.name}, CA`,
  },
  serviceType: "Trenchless Sewer Repair",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function LakeElsinoreTrenchlessPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <main>
        <TrenchlessCityPage city={city} />
      </main>
    </div>
  );
}
