import type { Metadata } from "next";
import Script from "next/script";
import { ServiceAreasPage as ServiceAreas } from "@/components/ServiceAreasPage";
import { getLocalBusinessSchema } from "@/lib/local-business";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Service Areas — Riverside County",
  description:
    "Gardner Plumbing Co. serves 20 cities across Riverside County and neighboring communities. 30+ years, CSLB #1073177.",
  alternates: {
    canonical: "/service-areas",
  },
  openGraph: {
    title: "Service Areas — Gardner Plumbing Co. Riverside County",
    description:
      "Gardner Plumbing Co. serves 20 cities across Riverside County and neighboring communities. 30+ years, CSLB #1073177.",
    url: "/service-areas",
    images: [
      {
        url: "/GardnerTechVanTools.webp",
        width: 1200,
        height: 630,
        alt: "Gardner Plumbing Co. technician with service van — serving 20 cities across Riverside County and neighboring communities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Areas — Gardner Plumbing Co. Riverside County",
    description:
      "20 cities served across Riverside County and neighboring communities. CSLB #1073177.",
  },
};

// ─── JSON-LD Schemas ──────────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://gardnerplumbingco.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: "https://gardnerplumbingco.com/about-us",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Service Areas",
      item: "https://gardnerplumbingco.com/service-areas",
    },
  ],
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Service Areas — Gardner Plumbing Co. Riverside County",
  description:
    "Gardner Plumbing Co. serves 20 cities across Riverside County and neighboring communities. Licensed under CSLB #1073177 with 30+ years of experience.",
  url: "https://gardnerplumbingco.com/service-areas",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    url: "https://gardnerplumbingco.com",
    name: "Gardner Plumbing Company",
  },
  breadcrumb: breadcrumbSchema,
  dateModified: "2026-06-30",
};

// Same Plumber entity as the sitewide block (street, ZIP 92563, Murrieta
// geo, legal name, CSLB #1073177, published review count). Emitting that
// object again keeps this page from publishing a second business. The old
// block used ZIP 92562 and the Temecula centroid. Hours stay on the sitewide
// block and are not redefined here.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How far does Gardner Plumbing travel from Murrieta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gardner Plumbing Co. regularly travels up to roughly 45 miles from our Murrieta headquarters. That radius covers all 20 cities in our service area, from Eastvale and Corona to the north, Banning to the east, and San Jacinto to the northeast. For exact coverage in your neighborhood, call (951) 246-4337.",
      },
    },
    {
      "@type": "Question",
      name: "Do you serve unincorporated Riverside County?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Unincorporated communities within Riverside County — including Pedley, Cherry Valley, and Mentone — fall inside our service area. Dispatchers serve on geography, not city-limit lines.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide emergency plumbing service to Banning, Beaumont, and nearby cities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Gardner Plumbing Co. provides 24/7 emergency dispatch to Banning, Beaumont, Calimesa, Cherry Valley, Yucaipa, Redlands, and Mentone. Emergency calls receive the same priority dispatch process regardless of location.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a trip charge for cities farther from Murrieta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Gardner Plumbing Co. does not charge trip fees or service-call fees to any of our 20 service cities. The Gardner Promise includes free in-home estimates and no dispatch fee — regardless of whether the call is in Murrieta or Banning.",
      },
    },
    {
      "@type": "Question",
      name: "Do you serve commercial properties across the service area?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Gardner Plumbing Co. serves commercial and industrial properties throughout all 20 cities. Commercial plumbing, hydro jetting, backflow prevention, and industrial plumbing services are available across the full service area.",
      },
    },
    {
      "@type": "Question",
      name: "Does Gardner Plumbing serve HOA communities and multi-family properties?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Gardner Plumbing Co. works with HOAs, property management companies, and multi-family properties throughout Riverside County and neighboring communities. We handle everything from individual unit repairs to common-area plumbing and main-line maintenance.",
      },
    },
  ],
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ServiceAreasPage() {
  const businessSchema = await getLocalBusinessSchema();

  return (
    <>
      <Script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="beforeInteractive"
      />
      <Script
        id="schema-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        strategy="beforeInteractive"
      />
      <Script
        id="schema-local-business-service-areas"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        strategy="beforeInteractive"
      />
      <Script
        id="schema-faq-service-areas"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        strategy="beforeInteractive"
      />
      <ServiceAreas />
    </>
  );
}
