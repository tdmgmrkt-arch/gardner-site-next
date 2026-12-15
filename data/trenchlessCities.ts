/**
 * Per-city content for the trenchless cluster's Phase 3 landing pages.
 *
 * Nine cities, all drawn from the approved 20-city service area
 * (seo/content-facts.md). The brief proposed seventeen; the rest sit outside
 * the territory and were cut — see seo/trenchless-cluster-architecture.md §4.
 *
 * WHAT MAKES THESE PAGES DIFFERENT FROM EACH OTHER
 * The brief asks for a verified local project on every city page. The client
 * has not supplied any, so these pages differentiate on the next most honest
 * thing: housing era. When a neighbourhood was built determines what the sewer
 * lateral is made of, and pipe material determines which trenchless methods
 * are even possible. That is a real local distinction, not a find-and-replace
 * of the city name — which the brief explicitly warns against.
 *
 * Every `localContext` claim below is a housing-stock generalisation, not an
 * assertion about a specific property. Nothing here invents a job Gardner did.
 */

export interface TrenchlessCity {
  /** City name as it appears in copy. Must be in the approved service area. */
  name: string;
  /** URL segment: /services/plumbing/<slug>-trenchless-sewer-repair */
  slug: string;
  /** Official city site. Only verified URLs already used elsewhere in this repo. */
  cityUrl: string;
  /** Drive context from the Murrieta base, for the dispatch line. */
  dispatch: string;
  /** Dominant housing era(s) — drives the pipe-material angle. */
  era: string;
  /** 2-3 sentences of genuine local framing. Housing stock, soil, trees. */
  localContext: string;
  /** The pipe materials most likely under homes of that era. */
  likelyMaterials: string;
  /** The single most common trenchless question in that market. */
  localConcern: { question: string; answer: string };
  /** Well-known areas within the city. Neighbourhoods only — never other cities. */
  areas: string[];
}

export const trenchlessCities: TrenchlessCity[] = [
  {
    name: "Temecula",
    slug: "temecula",
    cityUrl: "https://temeculaca.gov",
    dispatch: "a few minutes south of our Murrieta base",
    era: "1990s–2000s tracts around an older Old Town core",
    localContext:
      "Temecula is two housing stories in one city. The tracts that filled in through the 1990s and 2000s sit on ABS and PVC laterals that rarely fail from material age — when they back up, the cause is usually roots from maturing landscaping finding a joint. Old Town and the older pockets around it are a different question entirely, with laterals old enough to be clay.",
    likelyMaterials:
      "ABS and PVC in the newer tracts; clay in and around Old Town",
    localConcern: {
      question:
        "My Temecula home is only 25 years old. Can the sewer line really be the problem?",
      answer:
        "Yes, though usually for a different reason than in an older home. A 1990s or 2000s lateral is most likely ABS or PVC, which does not deteriorate the way clay or cast iron does — the material is probably fine. What has changed is above ground: landscaping planted when the tract was built is now mature, and roots reach a joint or a settled section and get in. The other common finding in newer tracts is a belly, where backfill settled unevenly after construction and the line lost its fall. A belly is the one finding trenchless cannot fix, because both lining and bursting follow the existing path — so the camera inspection matters as much here as on an older street.",
    },
    areas: [
      "Old Town",
      "Harveston",
      "Redhawk",
      "Vail Ranch",
      "Paloma del Sol",
      "Chardonnay Hills",
    ],
  },
  {
    name: "Menifee",
    slug: "menifee",
    cityUrl: "https://cityofmenifee.us",
    dispatch: "a short run north from Murrieta",
    era: "mid-century Sun City-era homes alongside 2000s–2010s development",
    localContext:
      "Menifee covers a wider span of housing ages than most of its neighbours. The Sun City neighbourhoods within the city date to the 1960s and carry laterals old enough that material failure, not just roots, is on the table. The newer developments built out through the 2000s and 2010s are a different proposition, where settlement and root intrusion are the likelier causes.",
    likelyMaterials:
      "Clay and early cast iron in the Sun City-era streets; ABS and PVC in newer development",
    localConcern: {
      question:
        "Our Menifee neighbourhood was built in the 1960s. Is the original sewer line at the end of its life?",
      answer:
        "Quite possibly, and it is worth finding out before it fails rather than after. A lateral from the 1960s is likely clay, occasionally cast iron, and both have known failure modes at that age — clay cracks at the joints and admits roots, cast iron corrodes from the inside and loses wall thickness. Neither necessarily means replacement today. What the camera establishes is whether the pipe still holds its line and grade, which is the difference between a trenchless replacement through two access pits and a conventional excavation. Homes of that era in Menifee are among the stronger pipe bursting candidates we see.",
    },
    areas: [
      "Sun City",
      "Audie Murphy Ranch",
      "Heritage Lake",
      "Quail Valley",
      "Romoland-adjacent tracts",
      "Menifee Lakes",
    ],
  },
  {
    name: "Lake Elsinore",
    slug: "lake-elsinore",
    cityUrl: "https://www.lake-elsinore.org",
    dispatch: "a straight run northwest from our Murrieta base",
    era: "early-20th-century lakefront and downtown stock plus modern hillside tracts",
    localContext:
      "Lake Elsinore has some of the oldest housing in southwest Riverside County around the historic downtown and the lakefront, where laterals can predate the materials most homeowners assume are under the yard. The hillside tracts built since the 1990s are newer, but slope introduces its own variable: grade and settlement matter more on a hillside run than on a flat lot.",
    likelyMaterials:
      "Clay and occasionally Orangeburg downtown and lakefront; ABS and PVC in hillside tracts",
    localConcern: {
      question:
        "Does the slope on my Lake Elsinore property change how the sewer line gets replaced?",
      answer:
        "It changes what the inspection is looking for and where the access pits can go. On a hillside run, the lateral's fall is steeper than on a flat lot, and soil movement over the years can shift sections out of alignment rather than simply sagging them. A severe offset can stop a bursting head from passing, which is exactly the kind of thing that has to be established before a method is promised rather than discovered mid-job. Pit placement is also constrained by slope and by what sits on the surface, so we walk those locations with you before any excavation is scheduled.",
    },
    areas: [
      "Historic Downtown",
      "Lakeshore",
      "Tuscany Hills",
      "Canyon Hills",
      "Rosetta Canyon",
      "Lakeland Village-adjacent streets",
    ],
  },
  {
    name: "Perris",
    slug: "perris",
    cityUrl: "https://www.cityofperris.org",
    dispatch: "north of Murrieta via the I-215 corridor",
    era: "an older historic core with substantial newer tract and logistics-era growth",
    localContext:
      "Perris has a genuinely old downtown core — the city dates to the 1880s — surrounded by housing that arrived in waves much later. That spread means two homes a few streets apart can have laterals seventy years different in age. The expansive soils common across this part of the valley also move seasonally, which is hard on rigid pipe joints.",
    likelyMaterials:
      "Clay and cast iron in and around the historic core; ABS and PVC in newer tracts",
    localConcern: {
      question:
        "Does the soil in Perris cause sewer line problems on its own?",
      answer:
        "It contributes, particularly with older rigid pipe. Expansive soils across this part of the valley swell when wet and shrink when dry, and that seasonal movement works on pipe joints year after year. Clay laterals, which are rigid and jointed every few feet, are the least forgiving of it — joints open slightly, roots find the gap, and what started as soil movement presents as a root blockage. Modern ABS and PVC handle the movement better because the runs are longer and the joints fewer. The camera tells us whether what you have is a root problem, a joint problem, or a section that has shifted far enough to need excavation.",
    },
    areas: [
      "Downtown Perris",
      "Perris Valley",
      "May Ranch",
      "Green Valley",
      "Villages of Avalon",
      "Monument Ranch",
    ],
  },
  {
    name: "Hemet",
    slug: "hemet",
    cityUrl: "https://www.hemetca.gov",
    dispatch: "northeast of Murrieta, covered daily",
    era: "large mid-century and 1970s–80s stock, much of it in established retirement communities",
    localContext:
      "Hemet has one of the deeper concentrations of older housing in the service area, including extensive mid-century and 1970s development with mature street trees alongside. That combination — ageing laterals plus decades of root growth — makes it one of the markets where sewer line failures turn up most consistently, and where replacement rather than repair is more often the honest answer.",
    likelyMaterials:
      "Clay predominantly, cast iron in places, and Orangeburg in some post-war construction",
    localConcern: {
      question:
        "Why do sewer lines seem to fail so often in older Hemet neighbourhoods?",
      answer:
        "Two things compounding. The laterals are old enough that the material itself is near the end of its service life — clay cracks at the joints, cast iron corrodes from the inside, and Orangeburg, which turns up in some post-war construction, deforms and collapses as it ages. At the same time, street trees planted when those neighbourhoods were built are now mature, and roots seek the moisture at any joint that has opened. Neither factor alone would be unusual. Together they explain why a Hemet homeowner can clear the same line repeatedly and have it return — the cleaning works, but the reason the blockage forms has not changed.",
    },
    areas: [
      "Downtown Hemet",
      "East Hemet",
      "Seven Hills",
      "Sierra Dawn",
      "Four Seasons",
      "McSweeny Farms",
    ],
  },
  {
    name: "San Jacinto",
    slug: "san-jacinto",
    cityUrl: "https://www.sanjacintoca.gov",
    dispatch: "northeast of Murrieta, next to Hemet on the same route",
    era: "a historic core from the 1880s with newer tract growth around it",
    localContext:
      "San Jacinto is one of the oldest incorporated cities in Riverside County, and the housing near its original core reflects that. The valley floor also carries a high water table in places and soils that move, both of which are unkind to rigid jointed pipe over decades.",
    likelyMaterials:
      "Clay through the older areas, with cast iron and some Orangeburg; modern materials in newer tracts",
    localConcern: {
      question:
        "Can a high water table affect sewer line repair options in San Jacinto?",
      answer:
        "It can affect how the work is carried out more than whether it is possible. Groundwater in an excavation has to be managed while the crew is working at pipe depth, and saturated ground behaves differently during backfill and compaction than dry soil does. It also matters for diagnosis: groundwater infiltrating through cracked joints is a real failure mode, and one the camera can show. None of this rules out trenchless methods, but it is the kind of site condition that belongs in the estimate up front rather than appearing as a change order once the ground is open.",
    },
    areas: [
      "Downtown San Jacinto",
      "Park Hill",
      "Soboba Springs",
      "The Villages",
      "North San Jacinto",
      "Valle Vista-adjacent streets",
    ],
  },
  {
    name: "Corona",
    slug: "corona",
    cityUrl: "https://www.coronaca.gov",
    dispatch: "the northwest edge of our service area",
    era: "an early-1900s downtown grid with extensive 1980s–2000s hillside growth",
    localContext:
      "Corona's historic downtown — the original Circle City grid — carries housing from the early 1900s, with laterals to match. The hillside and south-side communities built from the 1980s onward are an entirely different proposition, generally modern pipe where roots and settlement rather than material failure are the usual culprits.",
    likelyMaterials:
      "Clay and cast iron through the Circle City grid; ABS and PVC in later hillside tracts",
    localConcern: {
      question:
        "My Corona home is in the older part of town. Is the lateral likely original?",
      answer:
        "On a property from the early 1900s, often yes — at least in part. A long-lived home frequently has a patchwork lateral, where sections have been replaced over the decades and others never touched, so the run can be a mix of clay, cast iron, and whatever was current when someone last dug. That matters for method selection, because a mixed run behaves differently than a uniform one and a transition between materials is a common failure point. The camera and a line locate establish what is actually down there rather than what the age of the house suggests.",
    },
    areas: [
      "Circle City / Downtown",
      "South Corona",
      "Eagle Glen",
      "Corona Hills",
      "Sierra Del Oro",
      "Temescal Valley-adjacent streets",
    ],
  },
  {
    name: "Riverside",
    slug: "riverside",
    cityUrl: "https://riversideca.gov",
    dispatch: "the northern reach of our service area",
    era: "some of the oldest residential stock in the county, from the 1890s onward",
    localContext:
      "Riverside has housing older than almost anywhere else in the service area — the Wood Streets, the Victoria Avenue corridor, and the neighbourhoods around downtown include homes from the 1890s through the 1930s. Those streets also carry some of the most mature trees in the region. For sewer laterals, that is the most demanding combination there is.",
    likelyMaterials:
      "Clay predominantly, with cast iron and Orangeburg both turning up; modern pipe in post-1990 areas",
    localConcern: {
      question:
        "The mature trees on my Riverside street are protected. Does that rule out sewer work?",
      answer:
        "It is a real constraint and it shapes the method rather than preventing the work. Trenchless matters more here than almost anywhere in the service area precisely because the alternative — a trench running the length of the front yard — is what threatens a mature root system. Pipe bursting works from compact access pits instead, so the ground along the run stays closed. Where the pits land still needs care around protected trees, and that is part of what we assess before quoting. Local tree ordinances vary, so confirm what applies to your property; we will tell you honestly if the method we would normally recommend is not workable on your lot.",
    },
    areas: [
      "Wood Streets",
      "Victoria Avenue corridor",
      "Downtown Riverside",
      "Canyon Crest",
      "Arlington",
      "La Sierra",
    ],
  },
  {
    name: "Moreno Valley",
    slug: "moreno-valley",
    cityUrl: "https://moval.org",
    dispatch: "north on the I-215 corridor from Murrieta",
    era: "overwhelmingly 1980s onward, with rapid build-out through the 1990s",
    localContext:
      "Moreno Valley is a comparatively young city — most of its housing went up from the 1980s onward, during a period of very fast build-out. That means modern pipe under most properties and relatively few material-failure cases. What shows up instead is the signature of rapid tract construction: backfill that settled unevenly, and landscaping now mature enough for roots to reach a joint.",
    likelyMaterials:
      "ABS and PVC under the large majority of properties",
    localConcern: {
      question:
        "If Moreno Valley homes mostly have modern pipe, why would a line still fail?",
      answer:
        "Because the pipe material is only one of the things that can go wrong. The most common finding under newer tract housing is a belly — a section where backfill settled unevenly after construction and the lateral lost its fall, so water pools instead of draining. It produces exactly the symptoms people associate with an old sewer line, and it does not improve on its own. It also cannot be corrected trenchlessly, because both lining and bursting follow the existing path and would preserve the sag. Root intrusion at a settled joint is the other regular finding. Both are diagnosed the same way: camera the line before anyone quotes a fix.",
    },
    areas: [
      "Sunnymead",
      "Moreno Valley Ranch",
      "Edgemont",
      "Rancho Belago",
      "Towngate",
      "Hidden Springs",
    ],
  },
];

/** Lookup by slug, for generateStaticParams-style use or direct import. */
export const trenchlessCityBySlug = Object.fromEntries(
  trenchlessCities.map((c) => [c.slug, c]),
) as Record<string, TrenchlessCity>;
