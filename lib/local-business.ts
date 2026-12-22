import { fallbackSchemaAggregateRating, getSchemaAggregateRating } from "@/lib/google-reviews";
import { businessProfile } from "@/lib/site-config";

/**
 * One Plumber entity for the whole site. Pages that need to mention the
 * business should reference `businessProfile.id` instead of publishing a
 * second address, ZIP, or review count.
 *
 * Hours are the existing sitewide 24/7 window. They are not redefined here.
 */
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": businessProfile.id,
  name: businessProfile.name,
  legalName: businessProfile.legalName,
  alternateName: businessProfile.dbaLine,
  image: businessProfile.image,
  url: businessProfile.url,
  telephone: businessProfile.telephone,
  priceRange: businessProfile.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: businessProfile.streetAddress,
    addressLocality: businessProfile.addressLocality,
    addressRegion: businessProfile.addressRegion,
    postalCode: businessProfile.postalCode,
    addressCountry: businessProfile.addressCountry,
  },
  areaServed: [
    "Banning",
    "Beaumont",
    "Calimesa",
    "Cherry Valley",
    "Corona",
    "Eastvale",
    "Hemet",
    "Jurupa Valley",
    "Lake Elsinore",
    "Menifee",
    "Mentone",
    "Moreno Valley",
    "Murrieta",
    "Pedley",
    "Perris",
    "Redlands",
    "Riverside",
    "San Jacinto",
    "Temecula",
    "Yucaipa",
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: businessProfile.latitude,
    longitude: businessProfile.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  sameAs: [
    "https://www.facebook.com/people/Gardner-Plumbing-Company/100063665179161/",
    "https://www.instagram.com/gardnerplumbingco/",
    "https://www.youtube.com/channel/UCn8DkWu_niFYrW7jCtsUkUg",
    "https://www.yelp.com/biz/gardner-plumbing-company-murrieta-9",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: `CSLB License #${businessProfile.cslbLicense}`,
    identifier: businessProfile.cslbLicense,
    recognizedBy: {
      "@type": "Organization",
      name: "Contractors State License Board",
      sameAs: "https://www.cslb.ca.gov",
    },
  },
  aggregateRating: fallbackSchemaAggregateRating,
  description:
    "Reliable plumbing services in Riverside County for over 30 years. Licensed, insured, and available 24/7 for emergency plumbing services.",
  paymentAccepted: "Cash, Credit Card, Check, Financing Available",
  currenciesAccepted: "USD",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plumbing Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Emergency Plumbing Services",
          description: "24/7 emergency plumbing repair and service",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Water Heater Service",
          description: "Water heater repair, replacement, and installation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Drain Cleaning",
          description: "Professional drain cleaning and clog removal",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Leak Detection",
          description: "Advanced leak detection and repair services",
        },
      },
    ],
  },
};

/** Sitewide Plumber JSON-LD. aggregateRating refreshes daily when Places env vars are set. */
export async function getLocalBusinessSchema() {
  return {
    ...localBusinessSchema,
    aggregateRating: await getSchemaAggregateRating(),
  };
}
