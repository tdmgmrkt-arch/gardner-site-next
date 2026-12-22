import { TrenchlessSewerReplacement } from "@/components/TrenchlessSewerReplacement";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Trenchless Sewer Line Replacement Murrieta, CA | No-Dig Replacement",
  description:
    "Trenchless sewer line replacement in Murrieta & Riverside County. Compare it against an open trench, see how feasibility is determined, get an itemized written quote.",
  openGraph: {
    title:
      "Trenchless Sewer Line Replacement Murrieta, CA | Gardner Plumbing Co.",
    description:
      "Comparing sewer replacement options in Riverside County? See how trenchless replacement differs from an open trench, and what belongs in the written quote.",
    url: "https://gardnerplumbingco.com/services/plumbing/trenchless-sewer-replacement",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/trenchless-sewer-replacement",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────
// Kept in sync with components/TrenchlessSewerReplacement.tsx by hand. The last
// answer renders as JSX on the page; the plain-text version below carries the
// same claims.

const faqs = [
  {
    question:
      "How is trenchless replacement different from a conventional sewer replacement?",
    answer:
      "The pipe being installed is often similar; what differs is how it gets into the ground. Conventional replacement opens a trench along the full length of the lateral, lifts out the old pipe, lays the new one, then backfills and restores every surface that was cut. Trenchless replacement works through compact access pits at each end, drawing the new pipe along the existing path. The practical difference for a homeowner is the restoration bill and the state of the yard afterward — but trenchless is only an option where the pipe's route and grade are sound enough to follow.",
  },
  {
    question: "How do you determine whether my line can be done trenchlessly?",
    answer:
      "Three checks, in order. First, the camera run establishes the pipe's material, depth, route, and whether it still holds grade — a line sagging into a belly cannot simply be replaced along its own path, because the sag would be preserved. Second, we assess whether access pits can actually be placed where the method needs them without cutting the surfaces you were trying to protect, and whether other utilities sit too close. Third, we confirm what permit and inspection your city requires. Only then is a method recommended. If any of the three rules trenchless out, we tell you and quote conventional excavation instead.",
  },
  {
    question: "What does the written quote include?",
    answer:
      "The recommended method and the camera findings behind it, the length of the run and the pipe going in, the access pit locations, the restoration scope at each pit and the standard it will be put back to, permit and inspection fees listed as a separate pass-through line, the expected schedule for your job, and the total price. The price does not change without your written approval — if conditions change once the pits are open, we stop, explain, and wait for your sign-off before continuing.",
  },
  {
    question: "What does sewer line replacement cost in Murrieta?",
    answer: `Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, and access. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. The camera inspection that establishes which applies runs ${approvedPricing.cameraInspection}. Pipe bursting is quoted per project rather than from a standard rate. Your own number comes in writing after the inspection, and a scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: "Will my driveway or patio have to be cut?",
    answer:
      "Usually not with trenchless replacement, which is much of the reason homeowners ask about it. The surface above the run stays in place; disruption is concentrated at the access pits. The exception is when a pit has to land in hardscape because that is where the line's end point sits — and that is identified during the estimate, not discovered on the day. Where a cut is unavoidable, the restoration for it is written into the quote before you approve the work.",
  },
  {
    question: "Do I need a permit to replace my sewer lateral?",
    answer:
      "In most Riverside County jurisdictions, yes — sewer lateral replacement is permitted work, and some cities require an inspection before the trench or pits are backfilled. Requirements differ between cities, so we confirm what applies at your address rather than generalizing. Permit coordination is available and the fees appear as a pass-through line on your quote rather than being folded into the labor.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  {
    name: "Trenchless Sewer Repair",
    url: "/services/plumbing/trenchless-sewer-repair",
  },
  {
    name: "Trenchless Sewer Line Replacement",
    url: "/services/plumbing/trenchless-sewer-replacement",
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
  name: "Trenchless Sewer Line Replacement",
  description:
    "Trenchless sewer lateral replacement for residential properties across Murrieta and Riverside County. Feasibility is established by camera inspection, access assessment, and permit review before a method is recommended and an itemized written quote is issued.",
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
  serviceType: "Trenchless Sewer Line Replacement",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function TrenchlessSewerReplacementPage() {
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
        <TrenchlessSewerReplacement />
      </main>
    </div>
  );
}
