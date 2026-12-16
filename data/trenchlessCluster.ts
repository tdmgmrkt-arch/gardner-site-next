import { publishedReviews } from "@/lib/site-config";

/**
 * Shared constants for the trenchless sewer & pipe bursting cluster.
 *
 * The cluster spans 26 pages across six phases. Every page reads its service
 * area, pricing, and prohibited-claim rules from here so the facts cannot
 * drift page to page.
 *
 * Architecture + rationale: seo/trenchless-cluster-architecture.md
 * Canonical facts: seo/content-facts.md
 */

/**
 * Canonical service area — the 20-city list trimmed 2026-11-24.
 * Nothing east of Banning is in scope. Do not add cities here without
 * updating seo/content-facts.md first.
 */
export const serviceAreas = [
  "Murrieta",
  "Temecula",
  "Menifee",
  "Lake Elsinore",
  "Perris",
  "Hemet",
  "San Jacinto",
  "Moreno Valley",
  "Riverside",
  "Corona",
  "Eastvale",
  "Jurupa Valley",
  "Pedley",
  "Beaumont",
  "Banning",
  "Cherry Valley",
  "Calimesa",
  "Redlands",
  "Yucaipa",
  "Mentone",
] as const;

/**
 * Official city websites. Only cities with a URL already verified in this
 * repo are linked — the rest render as plain tiles rather than risk pointing
 * at an unverified destination. Several entries above (Cherry Valley,
 * Mentone, Pedley) are unincorporated and have no city site by design.
 */
export const cityLinks: Record<string, string> = {
  Murrieta: "https://murrietaca.gov",
  Temecula: "https://temeculaca.gov",
  Menifee: "https://cityofmenifee.us",
  "Lake Elsinore": "https://www.lake-elsinore.org",
  Perris: "https://www.cityofperris.org",
  Hemet: "https://www.hemetca.gov",
  "San Jacinto": "https://www.sanjacintoca.gov",
  "Moreno Valley": "https://moval.org",
  Riverside: "https://riversideca.gov",
  Corona: "https://www.coronaca.gov",
};

/**
 * Cities approved for their own trenchless landing page in Phase 3.
 * Murrieta is intentionally absent — the hub page serves it.
 */
export const cityPageTargets = [
  "Temecula",
  "Menifee",
  "Lake Elsinore",
  "Perris",
  "Hemet",
  "San Jacinto",
  "Corona",
  "Riverside",
  "Moreno Valley",
] as const;

/**
 * Client-approved pricing, lifted verbatim from /transparent-pricing.
 *
 * NOTE: there is deliberately no pipe-bursting figure. The client has not
 * supplied one. Pipe bursting copy explains what moves the estimate and
 * routes to a written quote — it must not quote a per-foot number.
 */
export const approvedPricing = {
  cameraInspection: "$250 – $400",
  trenchlessCippPerFoot: "$80 – $250 per linear foot",
  traditionalReplacementPerFoot: "$50 – $250 per linear foot",
  traditionalReplacementProject: "$3,000 – $20,000",
  hydroJetting: "$350 – $800",
} as const;

/** Canonical NAP + trust facts for this trade. Plumbing is C-36 under 1073177. */
export const trenchlessFacts = {
  phoneDisplay: "(951) 246-4337",
  phoneHref: "tel:9512464337",
  cslb: "CSLB #1073177",
  yearsInBusiness: "30+ years",
  reviews: publishedReviews.summary,
  serviceAreaPhrase: "across Riverside County and neighboring communities",
} as const;

/**
 * Factors that move a trenchless estimate. Used in place of a price on pages
 * where no approved figure exists.
 */
export const estimateFactors = [
  "Length of the line being replaced, measured from the camera inspection",
  "Depth of the lateral and the soil conditions between access points",
  "Where the access pits can be placed, and how many are needed",
  "Pipe material and diameter — and the diameter being pulled in",
  "Surface restoration: lawn, hardscape, driveway, or mature landscaping",
  "Permits and any required municipal inspection, listed as a pass-through line",
];
