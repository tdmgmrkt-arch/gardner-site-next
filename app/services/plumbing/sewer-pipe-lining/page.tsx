import { SewerPipeLining } from "@/components/SewerPipeLining";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Sewer Pipe Lining Murrieta, CA | CIPP Trenchless Repair",
  description:
    "Cured-in-place sewer pipe lining in Murrieta & Riverside County, $80–$250 per foot. A jointless pipe formed inside the old one. (951) 246-4337.",
  openGraph: {
    title:
      "Sewer Pipe Lining Murrieta, CA | CIPP Trenchless Repair | Gardner Plumbing Co.",
    description:
      "A resin liner cured inside your existing lateral leaves a continuous, jointless pipe — no trench. The camera confirms whether your host pipe qualifies.",
    url: "https://gardnerplumbingco.com/services/plumbing/sewer-pipe-lining",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/sewer-pipe-lining",
  },
};

// Kept in sync with components/SewerPipeLining.tsx by hand. The lining-vs-
// bursting answer renders as JSX; the plain text below carries the same claims.

const faqs = [
  {
    question: "What is cured-in-place pipe lining?",
    answer:
      "It is a trenchless rehabilitation method that forms a new pipe inside the existing one. A flexible tube saturated with resin is drawn or inverted into the cleaned host pipe, inflated so it presses against the interior wall, and cured in place until the resin hardens. The result is a continuous, jointless structural surface shaped to the original pipe. Nothing is excavated along the run — the work is done through existing access points, which is why a lateral under a driveway or mature planting can often be rehabilitated without disturbing the surface.",
  },
  {
    question: "What does sewer pipe lining cost?",
    answer: `Trenchless sewer line repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. For comparison, conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, typically ${approvedPricing.traditionalReplacementProject} for a complete residential line, and a sewer camera inspection runs ${approvedPricing.cameraInspection}. The band is wide because depth, access, diameter, and how much cleaning the host pipe needs first all move the figure. Your own number comes in writing after the inspection, with no trip fee on a scheduled visit. After-hours emergency dispatch fees may apply.`,
  },
  {
    question: "Will lining work on my line?",
    answer:
      "It depends on four things, all established by the camera. The pipe has to be continuous rather than collapsed, because a liner needs the host to act as its mould. It has to still hold its round shape. It has to keep its grade, since a liner installed through a belly preserves the sag permanently and the drainage problem returns. And there must be no severe offset preventing the liner from seating. A cracked, root-intruded clay lateral that still runs true is a common candidate. A deformed Orangeburg pipe or a collapsed section is not.",
  },
  {
    question: "Does lining make the pipe smaller?",
    answer:
      "Slightly, yes — the liner adds thickness to the inside wall. On a typical residential lateral that reduction is immaterial, and flow often improves rather than worsens because the new surface is smooth where the old one was rough with scale and root scarring. It does matter if the line was already undersized for the house. In that situation pipe bursting is usually the better answer, because it can increase diameter rather than reduce it.",
  },
  {
    question: "How is lining different from pipe bursting?",
    answer:
      "Lining rehabilitates the existing pipe; bursting replaces it. That is the whole distinction, and it decides which applies. Lining needs a host pipe sound enough to form against, so it works where the pipe is damaged but intact. Pipe bursting destroys the old pipe on its way through, so it works where lining cannot — collapsed runs, failed materials, or where the diameter needs increasing.",
  },
  {
    question: "Do the branch connections get blocked by the liner?",
    answer:
      "They are covered during installation and reopened afterward. On a residential lateral there are usually few or none between the house and the connection point, but where a branch exists it is reinstated as part of the job and verified on the final camera run. If your property has an unusual arrangement of connections, that is identified during the inspection rather than discovered mid-cure.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  {
    name: "Trenchless Sewer Repair",
    url: "/services/plumbing/trenchless-sewer-repair",
  },
  { name: "Sewer Pipe Lining", url: "/services/plumbing/sewer-pipe-lining" },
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
  name: "Sewer Pipe Lining (CIPP)",
  description:
    "Cured-in-place sewer pipe lining for residential properties across Murrieta and Riverside County. A resin liner is cured inside the existing lateral to form a continuous jointless pipe, where camera inspection confirms the host pipe qualifies.",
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
  serviceType: "Sewer Pipe Lining",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function SewerPipeLiningPage() {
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
        <SewerPipeLining />
      </main>
    </div>
  );
}
