import { MetadataRoute } from 'next';
import { posts } from '@/data/blogPosts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gardnerplumbingco.com';

  // Core pages
  const corePages = [
    { url: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/about-us', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/service-areas', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/contact-us', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/book-online', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/reviews', priority: 0.6, changeFrequency: 'weekly' as const },
    { url: '/blog', priority: 0.6, changeFrequency: 'weekly' as const },
    { url: '/financing', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/guarantee', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/clean-visit-promise', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/warranty', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/frequently-asked-questions', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/transparent-pricing', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/gardner-shield', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/terms-and-services', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  // Trade hubs — top of each service silo
  const tradeHubs = [
    '/services',
    '/services/hvac',
    '/services/maintenance-plans',
    '/services/plumbing/drain-cleaning',
  ];

  // Plumbing service pages
  const plumbingPages = [
    '/services/plumbing/emergency-service',
    '/services/plumbing/hydro-jetting',
    '/services/plumbing/gas-lines',
    '/services/plumbing/toilet-installation-and-repair',
    '/services/plumbing/water-filtration-system',
    '/services/plumbing/water-heater-service',
    '/services/plumbing/commercial-plumbing',
    '/services/plumbing/piping-and-repiping',
    '/services/plumbing/garbage-disposal-service',
    '/services/plumbing/sewer-and-septic',
    '/services/plumbing/leak-detection',
    '/services/plumbing/moen-flo-installation',
    '/services/plumbing/65-point-inspection',
    '/services/plumbing/burst-pipes',
    '/services/plumbing/water-damage',
    '/services/plumbing/backups',
    '/services/plumbing/no-hot-water',
    '/services/plumbing/backflow-prevention',
    '/services/plumbing/industrial-plumbing',
    // Trenchless sewer & pipe bursting cluster — Phase 1
    // (seo/trenchless-cluster-architecture.md). Phases 2-6 append here.
    '/services/plumbing/trenchless-sewer-repair',
    '/services/plumbing/pipe-bursting',
    '/services/plumbing/trenchless-sewer-replacement',
    // Phase 2 — supporting services
    '/services/plumbing/sewer-camera-inspection',
    '/services/plumbing/sewer-line-repair',
    '/services/plumbing/sewer-line-replacement',
    '/services/plumbing/sewer-pipe-lining',
  ];

  // Trenchless city landing pages — Phase 3. Nine cities drawn from the
  // approved 20-city service area; the brief's other proposals sit outside it.
  const trenchlessCityPages = [
    '/services/plumbing/temecula-trenchless-sewer-repair',
    '/services/plumbing/menifee-trenchless-sewer-repair',
    '/services/plumbing/lake-elsinore-trenchless-sewer-repair',
    '/services/plumbing/perris-trenchless-sewer-repair',
    '/services/plumbing/hemet-trenchless-sewer-repair',
    '/services/plumbing/san-jacinto-trenchless-sewer-repair',
    '/services/plumbing/corona-trenchless-sewer-repair',
    '/services/plumbing/riverside-trenchless-sewer-repair',
    '/services/plumbing/moreno-valley-trenchless-sewer-repair',
  ];

  // HVAC service pages
  const hvacPages = [
    '/services/hvac/ac',
    '/services/hvac/ac-installation',
    '/services/hvac/ac-repair',
    '/services/hvac/ac-maintenance',
    '/services/hvac/heating',
    '/services/hvac/furnace-installation',
    '/services/hvac/furnace-repair',
    '/services/hvac/furnace-maintenance',
    '/services/hvac/heat-pump-systems',
    '/services/hvac/mini-split-ac',
    '/services/hvac/thermostat-installation',
    '/services/hvac/hvac-maintenance-plans',
    '/services/hvac/indoor-air-quality',
    '/services/hvac/air-duct-cleaning',
    '/services/hvac/air-filtration-systems',
    '/services/hvac/whole-home-humidifiers',
    '/services/hvac/whole-home-dehumidifiers',
  ];

  // Electrical service pages
  const electricalPages = [
    '/services/electrical/power',
    '/services/electrical/repairs',
    '/services/electrical/fixtures',
    '/services/electrical/electrical-repairs',
    '/services/electrical/electrical-panel-upgrade',
    '/services/electrical/electrical-safety-inspection',
    '/services/electrical/emergency-electrical',
    '/services/electrical/ev-charger-installation',
    '/services/electrical/generator-installation',
    '/services/electrical/home-rewiring',
    '/services/electrical/lighting-installation',
    '/services/electrical/ceiling-fan-installation',
    '/services/electrical/outlets-and-switches',
    '/services/electrical/pool-spa-wiring',
    '/services/electrical/remodeling-electrical',
    '/services/electrical/smart-home-electrical',
    '/services/electrical/surge-protection',
  ];

  // City-specific drain cleaning pages
  const cityDrainCleaningPages = [
    '/services/plumbing/temecula-drain-cleaning',
    '/services/plumbing/murrieta-drain-cleaning',
    '/services/plumbing/perris-drain-cleaning',
    '/services/plumbing/menifee-drain-cleaning',
    '/services/plumbing/canyon-lake-drain-cleaning',
    '/services/plumbing/lake-elsinore-drain-cleaning',
    '/services/plumbing/corona-drain-cleaning',
    '/services/plumbing/moreno-valley-drain-cleaning',
    '/services/plumbing/riverside-drain-cleaning',
    '/services/plumbing/hemet-drain-cleaning',
    '/services/plumbing/san-jacinto-drain-cleaning',
    '/services/plumbing/wildomar-drain-cleaning',
  ];

  // Plumbing Help hub + scenario pages
  const plumbingHelpHub = [
    { url: '/plumbing-help', priority: 0.8, changeFrequency: 'monthly' as const },
  ];

  const plumbingHelpPages = [
    '/plumbing-help/pipe-burst-what-to-do',
    '/plumbing-help/drain-clog-what-to-do',
    '/plumbing-help/slab-leak-what-to-do',
    '/plumbing-help/plumbing-inspection-checklist',
  ];

  const currentDate = new Date().toISOString();

  const serviceEntry = (url: string, priority: number) => ({
    url: `${baseUrl}${url}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority,
  });

  // Blog posts come straight from the post data so new posts appear automatically.
  // Each carries its own publish date as lastModified; an unparseable date falls
  // back to the build date rather than dropping the URL.
  const blogPostPages = posts.map((post) => {
    const published = new Date(post.date);

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: Number.isNaN(published.getTime())
        ? currentDate
        : published.toISOString(),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    };
  });

  return [
    // Core pages
    ...corePages.map((page) => ({
      url: `${baseUrl}${page.url}`,
      lastModified: currentDate,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),

    // Trade hubs
    ...tradeHubs.map((url) => serviceEntry(url, 0.9)),

    // Service pages
    ...plumbingPages.map((url) => serviceEntry(url, 0.8)),
    ...hvacPages.map((url) => serviceEntry(url, 0.8)),
    // Electrical routes are intentionally NOT submitted. CSLB #1073177
    // (Nootbaar Plumbing Inc) is C-36, B, and C-4 — it has no C-10. The hub
    // and these subpages stay out of the sitemap until a client confirms a
    // C-10 and that these URLs should be indexed. Array kept for that day.
    // ...electricalPages.map((url) => serviceEntry(url, 0.8)),

    // City-specific pages
    ...cityDrainCleaningPages.map((url) => serviceEntry(url, 0.8)),
    ...trenchlessCityPages.map((url) => serviceEntry(url, 0.8)),

    // Plumbing Help hub
    ...plumbingHelpHub.map((page) => ({
      url: `${baseUrl}${page.url}`,
      lastModified: currentDate,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),

    // Plumbing Help scenario pages
    ...plumbingHelpPages.map((url) => serviceEntry(url, 0.7)),

    // Blog posts
    ...blogPostPages,

    // AI agent discovery
    {
      url: `${baseUrl}/ai-actions.json`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];
}
