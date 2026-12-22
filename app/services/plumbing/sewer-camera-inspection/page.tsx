import { SewerCameraInspection } from "@/components/SewerCameraInspection";
import Script from "next/script";
import type { Metadata } from "next";
import { approvedPricing, serviceAreas } from "@/data/trenchlessCluster";

export const metadata: Metadata = {
  title: "Sewer Camera Inspection Murrieta, CA | Video Pipe Inspection",
  description:
    "Sewer camera inspection in Murrieta & Riverside County, $250–$400. Watch the footage, get the finding and your real repair options. (951) 246-4337.",
  openGraph: {
    title:
      "Sewer Camera Inspection Murrieta, CA | Video Pipe Inspection | Gardner Plumbing Co.",
    description:
      "A camera run from the cleanout turns a hunch about your sewer line into a finding you can act on. Published price. No trip fee on scheduled visits. After-hours emergency dispatch fees may apply.",
    url: "https://gardnerplumbingco.com/services/plumbing/sewer-camera-inspection",
    images: ["/gardner_logo.webp"],
  },
  alternates: {
    canonical: "/services/plumbing/sewer-camera-inspection",
  },
};

// Kept in sync with components/SewerCameraInspection.tsx by hand. The last
// answer renders as JSX; the plain-text version below carries the same claims.

const faqs = [
  {
    question: "How does a sewer camera inspection work?",
    answer:
      "A waterproof camera on a flexible cable is fed into the sewer lateral, normally through the cleanout outside the house. As it travels, it sends live video to a monitor and a transmitter in the camera head lets the technician trace the line's route and depth from above ground. That means two things come out of the visit: a picture of the pipe's interior condition, and a map of where the pipe actually runs — which is what makes it possible to plan access points later without guessing.",
  },
  {
    question: "What does a sewer camera inspection cost in Murrieta?",
    answer: `A sewer camera inspection runs ${approvedPricing.cameraInspection}. That is a published figure on our pricing page rather than a number that moves depending on what the camera finds. A scheduled visit has no trip fee. After-hours emergency dispatch fees may apply. If the inspection leads to work, you get a written estimate for that work before anything is scheduled, and the price on the estimate is the price on the invoice.`,
  },
  {
    question: "What do I actually get at the end of it?",
    answer:
      "A walkthrough of the footage on the monitor while the camera is still in the line, the location of the fault measured along the run, the pipe material and diameter, the condition of the joints, and a plain explanation of whether what you have is a cleaning problem or a structural one. Then the repair options your findings actually allow — including the ones they rule out, which is often the more useful half. Anything you choose to proceed with gets a written estimate first.",
  },
  {
    question: "Should I get an inspection before buying a house?",
    answer:
      "For an older home, it is one of the highest-value checks available, and a standard home inspection does not include it — the lateral is invisible to a general inspector. A failed sewer line discovered after closing is the homeowner's problem, and replacement runs into the thousands. Homes built before 1990, properties with mature trees between the house and the street, and anything with a history of slow drains are the strongest candidates. The findings also give you something concrete to negotiate with before closing.",
  },
  {
    question: "Can the camera find where the pipe runs, not just what is wrong?",
    answer:
      "Yes, and this is the part homeowners tend not to know about. A transmitter in the camera head is tracked from the surface with a locator, which marks the line's route and depth. That matters for any work that follows: trenchless methods need access pits placed at specific points, and conventional excavation needs to know what it is digging toward. Locating also avoids the expensive mistake of opening ground in the wrong place.",
  },
  {
    question: "Is a camera inspection worth it if my drain is just slow?",
    answer:
      "For a single slow fixture, usually not — that is a localized clog and a drain cleaning is the right first step. The inspection earns its cost when the symptom points at the main line: several fixtures slow at once, a toilet that gurgles when the washer drains, or a clog that came back within months. It is also worth doing before paying for hydro jetting, because jetting a pipe that is already cracked can make the damage worse.",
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
    name: "Sewer Camera Inspection",
    url: "/services/plumbing/sewer-camera-inspection",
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
  name: "Sewer Camera Inspection",
  description:
    "Video sewer camera inspection and line locating for residential properties across Murrieta and Riverside County. Establishes pipe material, condition, fault location and route before any repair method is recommended.",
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
  serviceType: "Sewer Camera Inspection",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 250,
      maxPrice: 400,
      priceCurrency: "USD",
    },
  },
};

export default function SewerCameraInspectionPage() {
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
        <SewerCameraInspection />
      </main>
    </div>
  );
}
