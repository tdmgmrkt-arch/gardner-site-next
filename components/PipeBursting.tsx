"use client";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useState } from "react";
import Link from "next/link";
import { Modal } from "./Modal";
import { LeadForm } from "./LeadForm";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import {
  Shield,
  CheckCircle,
  Phone,
  DollarSign,
  Wrench,
  Award,
  HelpCircle,
  MapPin,
  AlertTriangle,
  Camera,
  Droplets,
  Clock,
} from "lucide-react";
import { ImagePromptPlaceholder } from "./ImagePromptPlaceholder";
import {
  serviceAreas,
  cityLinks,
  estimateFactors,
} from "@/data/trenchlessCluster";

// ─── Image prompts (sourced from seo/trenchless-image-prompts/phase-1-core-trio.md) ───

const HERO_PROMPT =
  "Photo of two plumbing technicians working at a compact rectangular access pit cut into a residential side yard, roughly four feet long. One technician stands in the pit guiding a length of black HDPE pipe downward; the other kneels at the edge of the pit. The surrounding lawn and hardscape are undisturbed, with plywood and a tarp protecting the grass at the pit edge. Equipment is out of frame or obscured behind the standing technician. Both wear light gray button-up work shirts with a red patch on the left chest, navy work pants, dark navy ball caps, black work boots. Stucco wall and drought-tolerant landscaping behind, hard midday directional sunlight. Documentary photography, 35mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no long open trench, no visible equipment branding or model names, no hi-vis vest, no hard hat, no white lab coat, no heavy excavator in frame, no text overlay, no watermark, no cartoon, no destroyed or torn-up lawn, no mud pit, no standing sewage";

const HERO_REF =
  "Attach the two real Gardner team reference photos (provided 2026-06-12) — uniform & likeness reference. Don't describe face, age, or ethnicity.";

const BEFORE_AFTER_PROMPT =
  "Split-scene photograph, single frame divided at vertical center, seamless lighting match across both halves. LEFT HALF: a section of old clay sewer pipe lying on soil, cracked along its length with fine tree roots threading through the joint, dirt-stained and deteriorated. RIGHT HALF: a section of new black HDPE pipe of the same diameter, clean, continuous, no joints visible. Straight-on 35mm lens, no people, no hands, technical documentation style, neutral daylight, plain soil background on both halves.";

const BEFORE_AFTER_NEGATIVE =
  "no people, no hands, no text overlay, no split-screen border line artifact, no mismatched lighting between halves, no watermark, no cartoon, no brand markings on pipe, no visible sewage or waste";

/**
 * Verified pipe bursting job for this page.
 *
 * The brief asks for original job photos and a real project on this page
 * specifically. None supplied yet — see seo/trenchless-cluster-architecture.md §8.
 * Renders only once populated.
 */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

// ─── Data ────────────────────────────────────────────────────────────────────

const howItWorks = [
  {
    icon: Camera,
    title: "1. The Line Is Inspected and Measured",
    description:
      "A camera run establishes the pipe material, the depth, the length of the run, and whether the geometry allows a bursting head to be pulled through. A line that has completely separated at an offset, or one sitting in a severe belly, may not qualify — that gets established here, not halfway through the job.",
    features: [
      "Fault Located to the Foot",
      "Depth and Run Length Measured",
      "Pipe Material Identified",
      "Suitability Confirmed or Ruled Out",
    ],
  },
  {
    icon: Wrench,
    title: "2. Access Pits Are Opened",
    description:
      "Two compact pits are excavated — one at the entry point near the house, one at the exit near the connection. Their placement depends on where the line runs and what is on the surface above it. This is the only digging the job requires, and we agree the pit locations with you before anything is opened.",
    features: [
      "Entry and Exit Pits Only",
      "Placement Agreed in Advance",
      "Surfaces Protected",
      "Spoil Contained on Tarps",
    ],
  },
  {
    icon: Droplets,
    title: "3. The Old Pipe Is Burst Outward",
    description:
      "A bursting head is drawn through the existing lateral. It fractures the old pipe and pushes the fragments outward into the surrounding soil, clearing the path as it goes. The old pipe is not removed — it becomes part of the bedding around the new line.",
    features: [
      "Follows the Existing Path",
      "Handles Clay and Cast Iron",
      "No Trench Along the Run",
      "Old Pipe Stays in the Ground",
    ],
  },
  {
    icon: Shield,
    title: "4. New HDPE Pipe Is Pulled Through",
    description:
      "A continuous length of high-density polyethylene pipe is drawn in directly behind the bursting head. Because it is fused into one piece with no joints along the run, the failure point that let roots in to begin with is gone. The diameter can often be increased at the same time.",
    features: [
      "Single Jointless Run",
      "Diameter Can Be Upsized",
      "No Joints for Roots to Enter",
      "Connections Tested Before Backfill",
    ],
  },
];

const benefits = [
  {
    icon: Droplets,
    title: "Works Where Lining Cannot",
    description:
      "Cured-in-place lining needs a host pipe intact enough to hold the liner's shape. Pipe bursting does not — it replaces the pipe outright, which is why a collapsed or badly deteriorated lateral is a bursting candidate rather than a lining one.",
  },
  {
    icon: Award,
    title: "Capacity Can Be Increased",
    description:
      "Because the bursting head displaces soil as it travels, the new pipe pulled in behind it can be a larger diameter than the one it replaces — useful where the original lateral was undersized for the house.",
  },
  {
    icon: DollarSign,
    title: "Quoted Per Project, in Writing",
    description:
      "Pipe bursting is priced from the specifics of your line rather than a flat per-foot rate. You get the number in writing before work begins, and it does not change without your written approval.",
  },
  {
    icon: Shield,
    title: "Licensed Plumbing Work",
    description:
      "Sewer lateral replacement is licensed plumbing work under CSLB #1073177. Where your city requires a permit and inspection, we coordinate it and list the fee as a pass-through line on the quote.",
  },
];

const goodCandidate = [
  "Clay lateral cracked at multiple joints with root intrusion along the run",
  "Cast iron that has corroded and lost wall thickness over decades",
  "Orangeburg pipe that has deformed or begun to collapse",
  "A lateral that has been spot-repaired more than once already",
  "An undersized line that would benefit from a larger diameter",
  "A run under lawn, landscaping, or a driveway you would rather not cut",
];

const poorCandidate = [
  "A significant belly where the line sags and holds standing water — bursting follows the existing path, so the sag stays",
  "A severe offset where two sections have separated far enough that a head cannot pass",
  "A failure located at the connection to the city main, which is usually a point repair",
  "Runs where other utilities sit too close to the line for soil displacement to be safe",
  "Situations where the access pits cannot be placed without cutting the surface you were trying to protect",
];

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
      "Pipe bursting is quoted per project rather than from a published per-foot rate, because the variables that move the price — depth, pit placement, surface restoration, permits — vary more between jobs than footage does. For reference, our published sewer pricing covers camera inspection at $250 to $400 and conventional sewer line replacement at $50 to $250 per linear foot. Your pipe bursting quote is prepared after the camera inspection and given to you in writing before work begins. There is no trip fee for the visit and no obligation to proceed.",
  },
  {
    question: "What happens to my lawn, driveway, and landscaping?",
    answer:
      "The surface above the run is left in place — that is the point of the method. Disturbance is concentrated at the two access pits, where soil is excavated onto tarps and the surrounding surface is protected while the crew works. Pits are backfilled and compacted when the pull is complete. Restoration scope is written into the estimate before work begins so there is no disagreement afterward about what gets put back and to what standard. Where a pit has to be placed in hardscape rather than soil, we identify that during the estimate rather than discovering it on the day.",
  },
  {
    question: "How is pipe bursting different from pipe lining?",
    answer: (
      <>
        Lining forms a new pipe inside the old one: a resin-saturated tube is
        inserted into the cleaned host pipe and cured in place, which requires
        the existing pipe to be structurally continuous enough to hold the
        liner&apos;s shape. Bursting replaces the pipe entirely, which is why it
        works on lines too far gone to line and why it can increase diameter
        rather than slightly reducing it. Neither is universally better — the
        pipe&apos;s condition decides. Our full comparison is in{" "}
        <Link
          href="/blog/trenchless-sewer-repair-lining-vs-bursting"
          className="text-red-400 hover:text-red-300 underline"
        >
          pipe lining vs. pipe bursting
        </Link>
        .
      </>
    ),
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function PipeBursting() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lastUpdated = "December 2026";

  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="relative py-20 sm:py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at center top, #1f2937 0%, #111827 50%, #000000 100%),
                linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
              `,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-left animate-fade-in">
              <nav className="absolute top-[-75px] mb-6">
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Breadcrumbs
                    items={[
                      { label: "Home", href: "/" },
                      { label: "Services", href: "/services" },
                      {
                        label: "Trenchless Sewer",
                        href: "/services/plumbing/trenchless-sewer-repair",
                      },
                      { label: "Pipe Bursting" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Wrench className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Trenchless Method
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Pipe Bursting in Murrieta —{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  A New Line
                </span>{" "}
                Along the Old Path
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                The old pipe is fractured outward while a new continuous one is
                pulled into its place — through two access pits instead of a
                trench down the yard. Here is how it works, when it fits, and
                when it does not.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Droplets, text: "Full-Run Replacement" },
                  { icon: Award, text: "Can Upsize Diameter" },
                  { icon: DollarSign, text: "Written Estimate First" },
                  { icon: Phone, text: "No Trip Fees" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-300">
                    <item.icon className="h-5 w-5 text-green-400" />
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:9512464337">
                  <Button
                    size="lg"
                    className="min-w-[220px] bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-4 rounded-xl shadow-lg border border-red-400/20 group"
                  >
                    <span className="flex items-center justify-center gap-3">
                      <Phone className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                      Call (951) 246-4337
                    </span>
                  </Button>
                </a>
                <Button
                  size="lg"
                  onClick={() => setIsModalOpen(true)}
                  className="min-w-[220px] w-full justify-center sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg border border-blue-400/20 group"
                >
                  <span className="flex items-center justify-center gap-3">
                    Request a Pipe Bursting Estimate
                  </span>
                </Button>
              </div>
            </div>

            <div className="relative group animate-slide-up">
              <ImagePromptPlaceholder
                slot="hero"
                aspectRatio="5 / 3"
                targetWidth={1000}
                targetHeight={600}
                targetFileName="trenchless/pipe-bursting-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. crew pulling new HDPE pipe through a compact access pit during a pipe bursting sewer replacement, with the surrounding lawn intact"
                className="w-full h-[400px] lg:h-[500px] rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Alert Banner ── */}
      <section className="relative overflow-hidden">
        <div
          className="relative overflow-hidden py-2 sm:py-3"
          style={{
            background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`,
            boxShadow: `
              inset 0 2px 0 rgba(255, 255, 255, 0.2),
              inset 0 -2px 0 rgba(0, 0, 0, 0.2),
              0 8px 32px rgba(139, 0, 0, 0.4),
              0 -8px 32px rgba(139, 0, 0, 0.3),
              0 12px 24px rgba(0, 0, 0, 0.6),
              0 -12px 24px rgba(0, 0, 0, 0.4)
            `,
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(135deg,
                transparent 0%,
                rgba(255, 255, 255, 0.1) 25%,
                rgba(255, 255, 255, 0.2) 50%,
                rgba(255, 255, 255, 0.1) 75%,
                transparent 100%
              )`,
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-white animate-pulse flex-shrink-0" />
                <span className="text-white font-bold text-lg sm:text-xl">
                  Been told your sewer line needs replacing?
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <Link href="tel:9512464337" className="w-full sm:w-auto">
                  <div className="flex items-center gap-2 bg-black/20 rounded-full px-4 py-2">
                    <Phone className="h-5 w-5 text-red-100" />
                    <span className="text-white font-bold text-lg">
                      (951) 246-4337
                    </span>
                  </div>
                </Link>
                <span className="text-red-100 font-semibold text-sm sm:text-base">
                  Get a second opinion — camera inspection, no trip fee
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at bottom, #374151 0%, #1f2937 50%, #111827 100%),
                linear-gradient(135deg, #2c2c2c 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <Wrench className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                How Pipe Bursting Works
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Stages, Two{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Access Pits
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Pipe bursting replaces a sewer lateral by fracturing the old pipe
              outward into the soil while drawing a new continuous HDPE pipe
              into the same path. It is one of two trenchless routes — see the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless sewer repair overview
              </Link>{" "}
              for how it compares, or{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-replacement"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless replacement
              </Link>{" "}
              if you are weighing the project as a whole.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 animate-slide-up">
            {howItWorks.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card
                  key={index}
                  className="group relative border-none overflow-hidden shadow-luxury hover-lift transition-all duration-500"
                  style={{
                    backgroundColor: "#202020",
                    backgroundImage:
                      "linear-gradient(145deg, #202020 0%, #1a1a1a 100%)",
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  <div className="absolute inset-[1px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg"></div>

                  <div className="relative z-10">
                    <CardHeader className="text-center pb-4 pt-8">
                      <div className="relative mb-6">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600/30 to-red-500/30 rounded-2xl flex items-center justify-center mx-auto group-hover:from-blue-600 group-hover:to-red-500 transition-all duration-500 shadow-lg">
                          <IconComponent className="h-8 w-8 sm:h-10 sm:w-10 text-blue-400 group-hover:text-white transition-all duration-500" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-100 transition-colors duration-300">
                        {step.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="px-6 pb-8">
                      <p className="text-gray-300 mb-6 leading-relaxed text-center group-hover:text-gray-200 transition-colors duration-300">
                        {step.description}
                      </p>
                      <ul className="space-y-2">
                        {step.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 text-sm"
                          >
                            <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                            <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Before / After */}
          <div className="glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  What Comes Out, What Goes In
                </h3>
                <div className="space-y-4 text-gray-300">
                  {[
                    "Old clay or cast iron, cracked at the joints where roots entered",
                    "Replaced by a single fused HDPE run with no joints along its length",
                    "Diameter maintained or increased, depending on the line and the soil",
                    "Connections at the house and at the main tested before backfill",
                    "Pits backfilled and compacted; restoration scope agreed in writing first",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <ImagePromptPlaceholder
                  slot="before-after"
                  aspectRatio="2 / 1"
                  targetWidth={800}
                  targetHeight={400}
                  targetFileName="trenchless/pipe-bursting-before-after.webp"
                  prompt={BEFORE_AFTER_PROMPT}
                  negativePrompt={BEFORE_AFTER_NEGATIVE}
                  altText="Before and after comparison showing cracked root-intruded clay sewer pipe beside the new continuous HDPE pipe that replaces it during pipe bursting"
                  className="w-full h-64 rounded-2xl"
                />
              </div>
            </div>
          </div>

          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Pipe Bursting Job in {PROJECT_EXAMPLE.city}
              </h3>
              <div className="space-y-3 text-gray-300">
                <p>
                  <span className="font-semibold text-white">
                    What the camera found:
                  </span>{" "}
                  {PROJECT_EXAMPLE.finding}
                </p>
                <p>
                  <span className="font-semibold text-white">
                    Method chosen:
                  </span>{" "}
                  {PROJECT_EXAMPLE.method}
                </p>
                <p>
                  <span className="font-semibold text-white">Restoration:</span>{" "}
                  {PROJECT_EXAMPLE.restoration}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Suitability ── */}
      <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at top, #1f2937 0%, #111827 50%, #000000 100%),
                linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                Suitability &amp; Limitations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              When Bursting Fits — and When It Does Not
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Pipe bursting follows the path of the pipe it replaces. That is
              its strength and also its limit. The camera inspection is what
              puts your line in one column or the other.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glassmorphism-dark rounded-3xl p-8 border border-green-500/20 shadow-luxury">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Typically a Good Candidate
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {goodCandidate.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glassmorphism-dark rounded-3xl p-8 border border-red-500/20 shadow-luxury">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-500 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Usually Needs a Different Approach
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {poorCandidate.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What changes the estimate */}
          <div className="mt-12 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                What Changes the Estimate
              </h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Pipe bursting is quoted per project rather than from a flat
              per-foot rate, because these factors move the number more than
              footage alone does. All of them are established during the camera
              inspection, before you are given a price.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {estimateFactors.map((factor, idx) => (
                <div key={idx} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>{factor}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/transparent-pricing">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 rounded-xl shadow-lg border border-blue-400/20 group">
                  <span className="flex items-center justify-center gap-3">
                    <DollarSign className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    See Published Sewer Pricing
                  </span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at bottom, #374151 0%, #1f2937 50%, #111827 100%),
                linear-gradient(135deg, #2c2c2c 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury group-hover:shadow-2xl transition-all duration-500 h-96 lg:h-full lg:min-h-[600px]">
                <Image
                  src="/GardnerTechVanTools.webp"
                  alt="Gardner Plumbing Co. technician and equipped service van on a Riverside County sewer replacement job"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[center_30%] rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
              </div>

              <div className="absolute bottom-6 left-6 glassmorphism-dark rounded-2xl p-4 border border-white/20 shadow-luxury animate-fade-in bg-black/60 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">900+</div>
                    <div className="text-gray-300 text-xs">
                      Five-Star Google Reviews
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  Why Homeowners Choose Us
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 drop-shadow-lg leading-tight">
                The Method Follows{" "}
                <span className="text-gradient bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  the Diagnosis
                </span>
              </h2>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed text-[16px]">
                Pipe bursting is the right answer for a lot of failing laterals
                in Riverside County — and the wrong one for some. Gardner
                Plumbing Co. has spent 30+ years on local sewer lines under CSLB
                #1073177, and the camera goes in before a method is named. If
                your line is a better fit for lining, a spot repair, or
                conventional excavation, that is what we will tell you.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 glassmorphism-dark rounded-xl border border-white/10 hover:border-green-500/30 transition-all duration-300 group hover-lift"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-green-600/30 to-green-500/30 rounded-xl flex items-center justify-center group-hover:from-green-600 group-hover:to-green-500 transition-all duration-300 flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-green-400 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg mb-2 group-hover:text-green-100 transition-colors duration-300">
                          {benefit.title}
                        </h4>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-3 rounded-xl shadow-lg border border-green-400/20 group"
              >
                <span className="flex items-center justify-center gap-3">
                  <Camera className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  Request a Pipe Bursting Estimate
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Service Areas ── */}
      <section
        id="service-area"
        className="py-16 sm:py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at top, #1f2937 0%, #111827 50%, #000000 100%),
                linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <MapPin className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                Service Areas
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 drop-shadow-lg">
              Pipe Bursting{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Across Riverside County
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta and serve 20 cities across Riverside
              County and neighboring communities. Sewer replacement often
              requires a city permit and inspection — call to confirm coverage
              and requirements for your address.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {serviceAreas.map((area) => {
              const href = cityLinks[area];
              const tile = (
                <>
                  <MapPin className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                  <span className="text-white font-medium">{area}</span>
                </>
              );

              return href ? (
                <a
                  key={area}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit the official website for ${area}`}
                  className="glassmorphism-dark rounded-xl p-4 border border-white/10 text-center hover:border-blue-500/30 transition-all duration-300 hover-lift block"
                >
                  {tile}
                </a>
              ) : (
                <div
                  key={area}
                  className="glassmorphism-dark rounded-xl p-4 border border-white/10 text-center"
                >
                  {tile}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at top left, #2c2c2c 0%, #1f2937 50%, #111827 100%),
                linear-gradient(135deg, #374151 0%, #1f2937 50%, #000000 100%)
              `,
            }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 85% 15%, rgba(220, 38, 38, 0.1) 0%, transparent 50%)
              `,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <HelpCircle className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Pipe Bursting{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Questions and Answers
              </span>
            </h2>
            <p className="text-[16px] text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              How the method works, where the pits go, what rules a line out,
              and what moves the estimate.
            </p>
          </div>

          <div className="mb-16 sm:mb-20 animate-slide-up">
            <div className="glassmorphism-dark rounded-3xl backdrop-blur-xl border border-white/10 shadow-luxury overflow-hidden hover-lift">
              <div
                className="relative overflow-hidden px-6 sm:px-8 py-6 sm:py-8"
                style={{
                  background: `linear-gradient(135deg, #8B0000 0%, #DC2626 50%, #B91C1C 100%)`,
                  boxShadow: `
                    inset 0 2px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -2px 0 rgba(0, 0, 0, 0.2),
                    0 8px 32px rgba(139, 0, 0, 0.4)
                  `,
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `linear-gradient(135deg,
                      transparent 0%,
                      rgba(255, 255, 255, 0.1) 25%,
                      rgba(255, 255, 255, 0.2) 50%,
                      rgba(255, 255, 255, 0.1) 75%,
                      transparent 100%
                    )`,
                  }}
                />
                <div className="relative flex items-center justify-center gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-inner">
                    <HelpCircle className="h-6 w-6 sm:h-7 sm:w-7 text-white drop-shadow-sm" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
                    Questions &amp; Answers
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                <Accordion
                  type="single"
                  collapsible
                  className="w-full space-y-4 sm:space-y-6"
                >
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="group relative border-none overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 animate-scale-in rounded-2xl"
                      style={{
                        backgroundColor: "#202020",
                        backgroundImage:
                          "linear-gradient(145deg, #202020 0%, #1a1a1a 100%)",
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                      <div className="absolute inset-[1px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl"></div>

                      <div className="relative z-10">
                        <AccordionTrigger className="text-left hover:no-underline text-white hover:text-blue-400 data-[state=open]:text-blue-500 px-6 sm:px-8 py-6 sm:py-8 transition-colors duration-300 text-base sm:text-lg font-semibold group/trigger">
                          <span className="flex items-center gap-4">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-600/30 to-blue-500/30 rounded-full flex items-center justify-center group-hover/trigger:from-blue-600 group-hover/trigger:to-blue-500 transition-all duration-300">
                              <HelpCircle className="h-4 w-4 text-blue-400 group-hover/trigger:text-white transition-colors duration-300" />
                            </div>
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-300 pb-6 sm:pb-8 pt-0 px-6 sm:px-8 ml-12 border-l-2 border-blue-500/20 text-base sm:text-lg leading-relaxed">
                          <div className="glassmorphism rounded-xl p-4 sm:p-6 border border-white/10">
                            {faq.answer}
                          </div>
                        </AccordionContent>
                      </div>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at center, #1f2937 0%, #111827 50%, #000000 100%),
                linear-gradient(135deg, #202020 0%, #374151 50%, #1f2937 100%)
              `,
            }}
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glassmorphism-dark rounded-3xl p-8 sm:p-12 border border-white/10 shadow-luxury text-center">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-red-600/20 to-red-500/20 rounded-full border border-red-500/30 backdrop-blur-sm">
              <Clock className="h-5 w-5 text-red-400" />
              <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">
                Next Step
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 drop-shadow-lg">
              Request a Pipe Bursting Estimate
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              We inspect the line, confirm whether bursting is the right method,
              walk the access pit locations with you, and put the price and the
              restoration scope in writing before anything is opened up.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:9512464337">
                <Button
                  size="lg"
                  className="min-w-[220px] bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-4 rounded-xl shadow-lg border border-red-400/20 group"
                >
                  <span className="flex items-center justify-center gap-3">
                    <Phone className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                    Call (951) 246-4337
                  </span>
                </Button>
              </a>
              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="min-w-[220px] bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-4 rounded-xl shadow-lg border border-blue-400/20"
              >
                Request an Estimate
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Gardner Plumbing Co. · CSLB #1073177 · 30+ years · 900+ five-star
              Google reviews
            </p>
          </div>
        </div>
      </section>

      {/* ── Modal ── */}
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <LeadForm />
      </Modal>
    </div>
  );
}
