import { SewerLineRepair } from "@/components/SewerLineRepair";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Sewer Line Repair Murrieta, CA | Main Sewer Line Repair",
  description:
    "Sewer line repair in Murrieta & Riverside County. We camera the line first, then say honestly whether it needs repair or replacement. No trip fee on scheduled visits. After-hours emergency dispatch fees may apply.",
  openGraph: {
    title:
      "Sewer Line Repair Murrieta, CA | Main Sewer Line Repair | Gardner Plumbing Co.",
    description:
      "Repeated main line backups have a cause. We diagnose it with a camera before quoting, and quote a repair when a repair is what it needs.",
    url: "https://gardnerplumbingco.com/services/plumbing/sewer-line-repair",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/sewer-line-repair",
  },
};

// Kept in sync with components/SewerLineRepair.tsx by hand. The "do you dig up
// the yard" answer renders as JSX; the plain-text version below matches it.

const faqs = [
  {
    question: "How do you tell a repair from a full replacement?",
    answer:
      "The camera decides it, and the question is whether the failure is in one place or everywhere. A single cracked section with sound pipe either side of it, or roots at one or two joints, is a repair — and a much cheaper one. A line failing at multiple points, a material at the end of its service life like Orangeburg or old clay, corroded-through cast iron, or a belly where the pipe has lost its fall is a replacement, because repairing one spot just moves the next failure down the run. We show you the footage and say which category your line falls into before quoting anything.",
  },
  {
    question: "My main line keeps backing up after it gets cleared. Why?",
    answer:
      "Because clearing a blockage treats the symptom, not the reason it formed there. Roots re-enter through the same cracked joint they came through last time and regrow within roughly twelve to eighteen months. A belly keeps collecting standing water and debris no matter how thoroughly it is snaked. An offset catches material on the lip every time. If a clog has come back within months, the useful next step is a camera inspection rather than another cleaning — otherwise you are paying repeatedly for the same visit.",
  },
  {
    question: "What does sewer line repair cost in Murrieta?",
    answer: `It depends entirely on what the camera finds, which is why the inspection comes first. For reference, our published figures are ${approvedPricing.cameraInspection} for a sewer camera inspection and ${approvedPricing.hydroJetting} for hydro jetting. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}, and full conventional replacement runs ${approvedPricing.traditionalReplacementPerFoot}. A localized repair sits well below a replacement — that gap is exactly why we diagnose before quoting. Your own number comes in writing after the inspection, with no trip fee on a scheduled visit. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: "Do you dig up the yard to repair a sewer line?",
    answer:
      "Not always, and often not at all. A localized fault can sometimes be addressed through the cleanout or with a spot repair that opens a small area rather than the full run. Where the whole lateral needs replacing, pipe bursting works through two compact access pits instead of a trench. Some situations genuinely do need conventional excavation — a belly needs its grade reset, which no trenchless method can do. The inspection tells us which applies, and the plan is in your estimate before anything opens.",
  },
  {
    question: "Is hydro jetting a repair?",
    answer:
      "No — it is a cleaning, and an effective one. High-pressure water scours grease, scale, and root mass off the full pipe diameter, which snaking does not do. But it restores a pipe rather than fixing one, so it is the right answer when the line is structurally sound and the wrong answer when it is not. Jetting a pipe that is already cracked or badly corroded can worsen the damage. That is why a camera inspection comes first whenever the line's condition is unknown.",
  },
  {
    question: "How quickly can someone come out?",
    answer:
      "An actively backing-up main line is an emergency and we dispatch 24/7 for it, every day of the year. A diagnostic visit for a line that is draining but behaving oddly gets scheduled normally. A scheduled diagnostic visit has no trip fee, and there is no obligation to proceed with whatever we find. After-hours emergency dispatch fees may apply. Call (951) 246-4337 and we will tell you honestly which of the two your situation is.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Sewer & Septic", url: "/services/plumbing/sewer-and-septic" },
  { name: "Sewer Line Repair", url: "/services/plumbing/sewer-line-repair" },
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
  name: "Sewer Line Repair",
  description:
    "Main sewer line repair for residential properties across Murrieta and Riverside County. Repeated backups are investigated with a camera inspection before a repair or replacement is recommended, and quoted in writing.",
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
  serviceType: "Sewer Line Repair",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function SewerLineRepairPage() {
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
        <SewerLineRepair />
      </main>
    </div>
  );
}
