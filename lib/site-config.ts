/**
 * Site-wide configuration constants for Gardner Plumbing Co.
 *
 * Review copy and schema both read `publishedReviews`. Do not hardcode a
 * different rating or count. Birdeye showed 4.9 from 1,477 Google reviews
 * on Dec 15, 2026; the published figure is rounded down to a stable
 * "1,400+" so pages do not drift apart.
 */

export const publishedReviews = {
  rating: 4.9,
  ratingLabel: "4.9",
  /** Integer for schema.org aggregateRating.reviewCount */
  reviewCount: 1400,
  /** Visible count. Use this string, not a live Places API total. */
  countLabel: "1,400+",
  summary: "1,400+ Google reviews",
} as const;

export const businessProfile = {
  /** Formal DBA used in schema. Site headings still say Gardner Plumbing Co. */
  name: "Gardner Plumbing Company",
  /** Schema.org legalName. No dba suffix. */
  legalName: "Nootbaar Plumbing Inc",
  /** Visible legal line, as the owner asked it written. */
  dbaLine: "Nootbaar Plumbing Inc. dba Gardner Plumbing Company",
  licenseLabel: "CSLB #1073177",
  legalDisclosure:
    "Nootbaar Plumbing Inc. dba Gardner Plumbing Company · CSLB #1073177",
  legalNameWithDba: "Nootbaar Plumbing Inc. dba Gardner Plumbing Company",
  id: "https://gardnerplumbingco.com/#business",
  url: "https://gardnerplumbingco.com",
  telephone: "+1-951-246-4337",
  image: "https://gardnerplumbingco.com/gardner_logo.webp",
  priceRange: "$$",
  streetAddress: "30714 Wealth St",
  addressLocality: "Murrieta",
  addressRegion: "CA",
  postalCode: "92563",
  addressCountry: "US",
  /**
   * 30714 Wealth St, Murrieta, CA 92563 (French Valley industrial center).
   * CompStak's property record for this address lists 33.57577, -117.11567.
   * This replaces the Temecula city-center point (33.4936, -117.1484).
   */
  latitude: 33.57577,
  longitude: -117.11567,
  cslbLicense: "1073177",
} as const;

export const siteConfig = {
  googleRatingFallback: {
    rating: publishedReviews.rating,
    count: publishedReviews.reviewCount,
  },
  social: {
    /** Direct link to Gardner Plumbing's Google reviews panel */
    google:
      "https://www.google.com/search?q=Gardner+Plumbing+Company+Reviews#lrd=ChIJJbI_CQ-d3IARD-2Dv6Lmh-8,1",
    facebook:
      "https://www.facebook.com/people/Gardner-Plumbing-Company/100063665179161/",
    instagram: "https://www.instagram.com/gardnerplumbingco/",
    yelp: "https://www.yelp.com/biz/gardner-plumbing-company-murrieta-9",
  },
};
