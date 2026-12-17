import { SewerLineReplacement } from "@/components/SewerLineReplacement";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Sewer Line Replacement Murrieta, CA | Trench or Trenchless",
  description:
    "Sewer line replacement in Murrieta & Riverside County. Compare open excavation against trenchless and get an itemised written estimate.",
  openGraph: {
    title:
      "Sewer Line Replacement Murrieta, CA | Trench or Trenchless | Gardner Plumbing Co.",
    description:
      "Broken, collapsed, or worn out? Compare open excavation and trenchless replacement, and see the line items that make quotes actually comparable.",
    url: "https://gardnerplumbingco.com/services/plumbing/sewer-line-replacement",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/sewer-line-replacement",
  },
};

// Kept in sync with components/SewerLineReplacement.tsx by hand. The last
// answer renders as JSX; the plain-text version below carries the same claims.

const faqs = [
  {
    question: "How do I know the line actually needs replacing, not repairing?",
    answer:
      "The camera inspection decides it, and the test is whether the failure is in one place or along the run. One cracked section with sound pipe either side is a repair. Failures at several points, a material at the end of its life like Orangeburg or old clay, corroded-through cast iron, or a belly that has lost its fall are replacements — patching one spot there simply moves the next failure down the line. We show you the footage and explain which category you are in before quoting. If it is a repair, we quote a repair.",
  },
  {
    question: "Should I replace it with an open trench or a trenchless method?",
    answer:
      "It depends on what the camera found, not on preference. Trenchless replacement works where the pipe's route and grade are still sound and the problem is the material — it keeps the lawn, driveway and planting in place by working from access pits at each end. Open excavation is the right answer when grade has to be corrected, when there is a severe offset, when the failure sits at the connection to the city main, or when other utilities sit too close for soil displacement to be safe. A belly in particular cannot be fixed trenchlessly, because both lining and bursting follow the existing path.",
  },
  {
    question: "What does sewer line replacement cost in Murrieta?",
    answer: `Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, access and restoration. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. Pipe bursting is quoted per project rather than from a standard rate. The camera inspection that establishes which applies runs ${approvedPricing.cameraInspection}. Your own figure comes in writing after the inspection, and a scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: "Do I need a permit, and who handles it?",
    answer:
      "In most Riverside County jurisdictions sewer lateral replacement is permitted work, and many cities require an inspection before the trench or pits are backfilled. Requirements differ between cities, so we confirm what applies at your specific address rather than generalising. We coordinate the permit and schedule the inspection, and the fees appear as a separate pass-through line on your quote rather than being folded into labour.",
  },
  {
    question: "What happens to my yard, and what gets put back?",
    answer:
      "Excavated soil goes onto tarps rather than across the lawn, and surfaces around the work area are protected while the crew is on site. Once the new line is in and tested, the ground is backfilled and compacted. What gets restored, and to what standard, is written into the estimate before you approve it — that detail is where replacement quotes most often differ from one another, so it is worth comparing line by line rather than on the total alone.",
  },
  {
    question: "Does it have to be replaced all at once?",
    answer:
      "Not always. Where the camera shows one bad section and sound pipe either side, a partial replacement or spot repair is legitimate and considerably cheaper. Replacing the full run earns its cost when the material itself is failing, because a partial fix on a deteriorating lateral tends to be followed by another one. We will tell you which situation the footage shows.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Sewer & Septic", url: "/services/plumbing/sewer-and-septic" },
  {
    name: "Sewer Line Replacement",
    url: "/services/plumbing/sewer-line-replacement",
  },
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
  name: "Sewer Line Replacement",
  description:
    "Full sewer lateral replacement for residential properties across Murrieta and Riverside County, by open excavation or trenchless method. Camera inspection and line locating establish which method the property allows before an itemised written quote is issued.",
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
  serviceType: "Sewer Line Replacement",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$$",
  },
};

export default function SewerLineReplacementPage() {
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
        <SewerLineReplacement />
      </main>
    </div>
  );
}
