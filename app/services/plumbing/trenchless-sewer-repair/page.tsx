import { TrenchlessSewerRepair } from "@/components/TrenchlessSewerRepair";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Trenchless Sewer Repair Murrieta, CA | No-Dig Sewer Line Repair",
  description:
    "Trenchless sewer repair in Murrieta, Temecula & Riverside County. Camera inspection first, written estimate before work begins. CSLB #1073177. Call (951) 246-4337.",
  openGraph: {
    title:
      "Trenchless Sewer Repair Murrieta, CA | No-Dig Sewer Line Repair | Gardner Plumbing Co.",
    description:
      "Trenchless sewer repair across Riverside County. We run the camera first, then recommend a method. Written estimate before work begins. Call (951) 246-4337.",
    url: "https://gardnerplumbingco.com/services/plumbing/trenchless-sewer-repair",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/trenchless-sewer-repair",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────
// FAQ text is kept in sync with components/TrenchlessSewerRepair.tsx by hand.
// If an answer changes there, change it here too or the rich result will drift
// from the rendered page.

const faqs = [
  {
    question: "What is trenchless sewer repair, and will my line qualify?",
    answer:
      "Trenchless sewer repair replaces or rehabilitates a sewer lateral through small access points at each end of the run instead of a trench dug along its full length. Whether your line qualifies depends on what the camera finds. A lateral that is cracked, root-intruded, or corroded but still holding its line and shape is usually a trenchless candidate. A line with a significant belly holding standing water, a severe offset where two sections have separated, or a failure right at the connection to the city main may need conventional excavation at that point. This is why no method is recommended before the inspection — the pipe's condition decides, not a preference.",
  },
  {
    question: "Does trenchless really mean no digging at all?",
    answer:
      "No, and any contractor promising zero digging is overselling it. Trenchless means the excavation is confined to compact access pits — typically one near the house and one near the connection point — rather than a continuous trench running the length of the lawn. The difference on a typical residential lateral is substantial: a few square feet of disturbed ground instead of the entire run, with driveways, patios, and mature landscaping usually left intact. But the pits are real excavation and they are part of every trenchless job.",
  },
  {
    question: "How do you decide between repairing the line and replacing it?",
    answer:
      "The camera inspection decides it. If the damage is localized — a single cracked section, one root-intruded joint, a short damaged run — a spot repair or rehabilitation of that section is often the right answer and the less expensive one. If the pipe is failing along its length, if the material itself has deteriorated the way Orangeburg and older clay do, or if repeated repairs have already been made, replacing the full run is the repair that actually lasts. We show you the footage and explain which category your line falls into before quoting.",
  },
  {
    question: "What does trenchless sewer work cost in Murrieta?",
    answer: `A sewer camera inspection runs ${approvedPricing.cameraInspection}. Trenchless sewer line repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, and access. Pipe bursting is quoted per project rather than from a standard rate, because length, depth, pit placement, and surface restoration move the number more than footage alone does. Every job gets a written estimate before work begins, and a scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: "How long does the work take?",
    answer:
      "It depends on the length of the run, how deep the lateral sits, where the access pits can go, and whether a permit and municipal inspection are required in your city. Rather than quote a schedule before seeing the line, we put the expected timeline for your specific job in the written estimate alongside the price, so you know what to plan around before anything is opened up.",
  },
  {
    question: "Does trenchless work on clay, cast iron, or Orangeburg pipe?",
    answer:
      "All three are common in Riverside County and all three are frequently replaced using trenchless methods. Clay laterals, standard in homes built through the 1970s, crack at the joints and admit roots — they are among the most common pipe bursting candidates. Cast iron corrodes from the inside and loses wall thickness over decades. Orangeburg, a bituminized fiber pipe used in some post-war construction, deforms and collapses as it ages and is essentially always a replacement rather than a repair. What matters is not only the material but the pipe's current geometry, which is what the camera establishes.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Sewer & Septic", url: "/services/plumbing/sewer-and-septic" },
  {
    name: "Trenchless Sewer Repair",
    url: "/services/plumbing/trenchless-sewer-repair",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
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
  name: "Trenchless Sewer Repair",
  description:
    "Trenchless sewer line repair and replacement for residential properties across Murrieta and Riverside County. Camera inspection establishes the fault before a method is recommended; work is performed through compact access points rather than a full-length trench.",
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
  areaServed: serviceAreas.map((city) => `${city}, CA`),
  serviceType: "Trenchless Sewer Repair",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function TrenchlessSewerRepairPage() {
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
        <TrenchlessSewerRepair />
      </main>
    </div>
  );
}
