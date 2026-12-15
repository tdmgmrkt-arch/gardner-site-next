/**
 * Which guides and articles each trenchless service page should link to.
 *
 * WHY THIS EXISTS
 * The brief told the editorial pieces to link to their service page, and they
 * do. Nobody specified the reverse, so the links only ran one way — and with
 * /blog rendered client-side (no post links in the server HTML), that left all
 * eleven pieces with zero inbound internal links. Published, in the sitemap,
 * and pointed at by nothing.
 *
 * Grouping follows the brief's own "articles by destination page" mapping,
 * extended to the guides. Existing posts that predate this cluster are included
 * where they are the best answer — the point is usefulness, not newness.
 */

export interface ReadingItem {
  slug: string;
  title: string;
  blurb: string;
}

export const trenchlessReading: Record<string, ReadingItem[]> = {
  "trenchless-sewer-repair": [
    {
      slug: "trenchless-sewer-repair-vs-replacement",
      title: "Repair or Replacement? How the Camera Decides",
      blurb:
        "What pushes a lateral into each column, and why the finding has to come before the quote.",
    },
    {
      slug: "trenchless-sewer-repair-lining-vs-bursting",
      title: "Pipe Lining vs. Pipe Bursting",
      blurb:
        "The two trenchless methods compared, and what qualifies a line for each.",
    },
    {
      slug: "can-you-replace-a-sewer-line-without-digging",
      title: "Can You Replace a Sewer Line Without Digging?",
      blurb:
        "Mostly — but not entirely. What trenchless actually digs, and what rules it out.",
    },
    {
      slug: "warning-signs-sewer-line-problem",
      title: "Warning Signs of a Sewer Line Problem",
      blurb:
        "The symptoms that point at the main line rather than a single fixture.",
    },
  ],

  "pipe-bursting": [
    {
      slug: "how-much-does-pipe-bursting-cost",
      title: "How Much Does Pipe Bursting Cost?",
      blurb:
        "Why there is no honest per-foot rate, and the six things that move your number.",
    },
    {
      slug: "pipe-bursting-vs-traditional-excavation",
      title: "Pipe Bursting vs. Traditional Excavation",
      blurb:
        "Access and restoration compared — plus four findings where digging wins.",
    },
    {
      slug: "trenchless-sewer-repair-lining-vs-bursting",
      title: "Pipe Lining vs. Pipe Bursting",
      blurb: "Rehabilitate or replace: which one your line actually qualifies for.",
    },
    {
      slug: "can-a-collapsed-sewer-line-be-replaced-without-digging",
      title: "Can a Collapsed Sewer Line Be Replaced Without Digging?",
      blurb:
        "A collapse rules out lining, but often not bursting. What decides it.",
    },
  ],

  "trenchless-sewer-replacement": [
    {
      slug: "trenchless-sewer-replacement-cost",
      title: "Trenchless Sewer Replacement Cost",
      blurb:
        "Scope, restoration and the exclusions that make two quotes incomparable.",
    },
    {
      slug: "sewer-line-replacement-under-a-driveway-or-concrete",
      title: "Replacement Under a Driveway or Concrete Slab",
      blurb:
        "Usually why trenchless is worth it — and occasionally why it is not.",
    },
    {
      slug: "sewer-line-replacement-without-destroying-landscaping",
      title: "Replacement Without Wrecking the Yard",
      blurb:
        "How trenchless protects mature planting, and what it cannot protect.",
    },
    {
      slug: "pipe-bursting-vs-traditional-excavation",
      title: "Pipe Bursting vs. Traditional Excavation",
      blurb: "The work area and restoration difference, stated plainly.",
    },
  ],

  "sewer-camera-inspection": [
    {
      slug: "sewer-camera-inspection-what-it-shows",
      title: "What a Sewer Camera Inspection Shows",
      blurb: "What the camera reveals and when the inspection earns its cost.",
    },
    {
      slug: "warning-signs-sewer-line-problem",
      title: "Warning Signs of a Sewer Line Problem",
      blurb: "The symptoms worth booking an inspection over.",
    },
    {
      slug: "can-a-collapsed-sewer-line-be-replaced-without-digging",
      title: "Can a Collapsed Sewer Line Be Replaced Without Digging?",
      blurb: "What the footage has to establish before anyone names a method.",
    },
    {
      slug: "tree-root-intrusion-plumbing",
      title: "Tree Root Intrusion in Sewer Lines",
      blurb:
        "The most common finding on older local laterals, and why it returns.",
    },
  ],

  "sewer-line-repair": [
    {
      slug: "trenchless-sewer-repair-vs-replacement",
      title: "Repair or Replacement? How the Camera Decides",
      blurb: "Exactly what pushes a line into each column.",
    },
    {
      slug: "warning-signs-sewer-line-problem",
      title: "Warning Signs of a Sewer Line Problem",
      blurb: "When repeated backups mean the lateral, not the drain.",
    },
    {
      slug: "tree-root-intrusion-plumbing",
      title: "Tree Root Intrusion in Sewer Lines",
      blurb: "Why roots regrow within twelve to eighteen months of clearing.",
    },
    {
      slug: "one-drain-clogged-or-every-drain-backing-up",
      title: "One Slow Drain or Every Drain?",
      blurb: "The quickest way to tell a local clog from a main line problem.",
    },
  ],

  "sewer-line-replacement": [
    {
      slug: "replacing-clay-sewer-pipes",
      title: "Replacing Clay Sewer Pipes",
      blurb: "The most common older pipe locally, and how it fails at the joints.",
    },
    {
      slug: "replacing-cast-iron-sewer-pipes",
      title: "Replacing Cast Iron Sewer Pipes",
      blurb: "It fails from the inside out, so the outside looks fine.",
    },
    {
      slug: "replacing-orangeburg-sewer-pipes",
      title: "Replacing Orangeburg Sewer Pipes",
      blurb: "Wood fibre and tar. Always a replacement, never a repair.",
    },
    {
      slug: "trenchless-sewer-replacement-cost",
      title: "Trenchless Sewer Replacement Cost",
      blurb: "What belongs in a quote you can actually compare.",
    },
  ],

  "sewer-pipe-lining": [
    {
      slug: "trenchless-sewer-repair-lining-vs-bursting",
      title: "Pipe Lining vs. Pipe Bursting",
      blurb: "Rehabilitate or replace — and which your host pipe allows.",
    },
    {
      slug: "can-you-replace-a-sewer-line-without-digging",
      title: "Can You Replace a Sewer Line Without Digging?",
      blurb: "What trenchless actually digs, and the three findings that rule it out.",
    },
    {
      slug: "replacing-clay-sewer-pipes",
      title: "Replacing Clay Sewer Pipes",
      blurb: "Cracked clay that still runs true is a common lining candidate.",
    },
    {
      slug: "trenchless-sewer-repair-vs-replacement",
      title: "Repair or Replacement? How the Camera Decides",
      blurb: "Where rehabilitation stops being enough.",
    },
  ],
};

/** City pages share one general set — they sell coverage, not method depth. */
export const cityReading: ReadingItem[] = [
  {
    slug: "trenchless-sewer-repair-vs-replacement",
    title: "Repair or Replacement? How the Camera Decides",
    blurb: "What pushes a lateral into each column.",
  },
  {
    slug: "how-much-does-pipe-bursting-cost",
    title: "How Much Does Pipe Bursting Cost?",
    blurb: "The six things that move the number on your property.",
  },
  {
    slug: "can-you-replace-a-sewer-line-without-digging",
    title: "Can You Replace a Sewer Line Without Digging?",
    blurb: "What trenchless actually digs, and what rules it out.",
  },
  {
    slug: "warning-signs-sewer-line-problem",
    title: "Warning Signs of a Sewer Line Problem",
    blurb: "The symptoms that point at the main line.",
  },
];
