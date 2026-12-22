import { PipeBursting } from "@/components/PipeBursting";
import Script from "next/script";
import type { Metadata } from "next";
import { serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Pipe Bursting Murrieta, CA | Trenchless Sewer Replacement",
  description:
    "Pipe bursting in Murrieta & Riverside County. A new sewer line pulled through the old path via two access pits. Camera inspection first. (951) 246-4337.",
  openGraph: {
    title:
      "Pipe Bursting Murrieta, CA | Trenchless Sewer Replacement | Gardner Plumbing Co.",
    description:
      "Pipe bursting replaces a failed sewer lateral through compact access pits instead of a trench. Camera inspection first, written estimate before work begins.",
    url: "https://gardnerplumbingco.com/services/plumbing/pipe-bursting",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/pipe-bursting",
  },
};

// ─── Structured Data ──────────────────────────────────────────────────────────
// Kept in sync with components/PipeBursting.tsx by hand. The last answer is
// rendered as JSX on the page; the plain-text equivalent below carries the same
// claims so the rich result does not diverge from what the visitor reads.

const faqs = [
  {
    question: "How does pipe bursting actually work?",
    answer:
      "A cable is threaded through the existing sewer lateral and attached to a bursting head sized slightly larger than the pipe. The head is pulled back through the line under high force. As it travels, it fractures the old pipe and pushes the fragments outward into the surrounding soil rather than pulling them out. Directly behind the head, a continuous length of fused HDPE pipe is drawn into the cleared path. When the pull finishes, the new line sits along the same route the old one took, the fragments of the old pipe remain in the ground as bedding around it, and the only excavation is the pit at each end.",
  },
  {
    question: "Where do the access pits go, and how big are they?",
    answer:
      "There are normally two — an entry pit near the house where the lateral starts, and an exit pit near the connection point at the street or septic tank. Size depends on depth: a shallow lateral needs a smaller pit than one sitting several feet down, because the crew needs working room at the pipe. Placement is driven by where the line actually runs, which the camera inspection establishes, and by what sits on the surface above it. We walk the proposed pit locations with you before any excavation starts, because that is the part of the job that touches your property.",
  },
  {
    question: "Is pipe bursting right for every sewer line?",
    answer:
      "No. Pipe bursting follows the path of the existing pipe, which means it inherits that path's problems. If the line sags into a belly that holds standing water, bursting replaces the pipe but preserves the sag — the drainage problem comes back. A severe offset where sections have separated can stop the head from passing. A failure right at the city main connection is usually a point repair instead. Nearby utilities can also rule it out, since the method works by displacing soil outward. The camera inspection is what separates a good candidate from a poor one, and we will tell you when a different method or conventional excavation is the better answer.",
  },
  {
    question: "What does pipe bursting cost in Murrieta?",
    answer:
      "Pipe bursting is quoted per project rather than from a published per-foot rate, because the variables that move the price — depth, pit placement, surface restoration, permits — vary more between jobs than footage does. For reference, our published sewer pricing covers camera inspection at $250 to $400 and conventional sewer line replacement at $50 to $250 per linear foot. Your pipe bursting quote is prepared after the camera inspection and given to you in writing before work begins. A scheduled visit has no trip fee and there is no obligation to proceed. After-hours emergency dispatch fees may apply.",
  },
  {
    question: "What happens to my lawn, driveway, and landscaping?",
    answer:
      "The surface above the run is left in place — that is the point of the method. Disturbance is concentrated at the two access pits, where soil is excavated onto tarps and the surrounding surface is protected while the crew works. Pits are backfilled and compacted when the pull is complete. Restoration scope is written into the estimate before work begins so there is no disagreement afterward about what gets put back and to what standard. Where a pit has to be placed in hardscape rather than soil, we identify that during the estimate rather than discovering it on the day.",
  },
  {
    question: "How is pipe bursting different from pipe lining?",
    answer:
      "Lining forms a new pipe inside the old one: a resin-saturated tube is inserted into the cleaned host pipe and cured in place, which requires the existing pipe to be structurally continuous enough to hold the liner's shape. Bursting replaces the pipe entirely, which is why it works on lines too far gone to line and why it can increase diameter rather than slightly reducing it. Neither is universally better — the pipe's condition decides.",
  },
];

const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  {
    name: "Trenchless Sewer Repair",
    url: "/services/plumbing/trenchless-sewer-repair",
  },
  { name: "Pipe Bursting", url: "/services/plumbing/pipe-bursting" },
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
  name: "Pipe Bursting",
  description:
    "Trenchless sewer lateral replacement by pipe bursting for residential properties across Murrieta and Riverside County. The existing pipe is fractured outward while a continuous HDPE pipe is pulled into its path through two compact access pits.",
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
  serviceType: "Pipe Bursting",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceRange: "$$",
  },
};

export default function PipeBurstingPage() {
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
        <PipeBursting />
      </main>
    </div>
  );
}
