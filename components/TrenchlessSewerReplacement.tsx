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
  FileText,
  Clock,
} from "lucide-react";
import { ImagePromptPlaceholder } from "./ImagePromptPlaceholder";
import {
  serviceAreas,
  cityLinks,
  approvedPricing,
} from "@/data/trenchlessCluster";

// ─── Image prompts (sourced from seo/trenchless-image-prompts/phase-1-core-trio.md) ───

const HERO_PROMPT =
  "Photo of a plumbing technician standing on a residential driveway with a homeowner, both looking down at a tablet showing a line diagram. A small, neatly cut access pit with clean edges is visible in the lawn a few feet away, with soil contained on a tarp. The driveway is uncut and intact. Technician wears a light gray button-up work shirt with a red patch on the left chest, navy work pants, dark navy ball cap, black work boots. Southern California home with stucco exterior, hard midday directional sunlight. Documentary photography, 50mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no cut or broken driveway, no long open trench, no heavy machinery in frame, no hi-vis vest, no hard hat, no visible equipment branding, no text overlay, no watermark, no cartoon, no stock photo handshake, no clipboard cliché";

const HERO_REF =
  "Attach the two real Gardner team reference photos (provided 2026-06-12) — uniform & likeness reference. Don't describe face, age, or ethnicity.";

/**
 * Verified replacement project for this page.
 * None supplied yet — see seo/trenchless-cluster-architecture.md §8.
 */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

// ─── Data ────────────────────────────────────────────────────────────────────

/** Work-area comparison. Deliberately not framed as "trenchless always wins." */
const comparison = [
  {
    factor: "Work area",
    trenchless:
      "Two compact access pits, typically one near the house and one near the connection point.",
    openTrench:
      "A continuous trench along the full length of the lateral, plus working room on either side.",
  },
  {
    factor: "Surface disruption",
    trenchless:
      "Lawn, driveway, patio, and mature planting above the run usually stay in place.",
    openTrench:
      "Anything sitting over the line is removed — turf, hardscape, and planting included.",
  },
  {
    factor: "Restoration scope",
    trenchless:
      "Backfill and compaction at the pits; surface repair limited to those locations.",
    openTrench:
      "Full-length backfill and compaction, then replacement of every surface that was cut.",
  },
  {
    factor: "Where it still wins",
    trenchless:
      "Runs where the pipe's line and grade are sound and the failure is material deterioration.",
    openTrench:
      "Bellies, severe offsets, main-line connection failures, and runs where grade must be reset.",
  },
  {
    factor: "What decides it",
    trenchless:
      "Camera inspection — pipe geometry, depth, access, and nearby utilities.",
    openTrench:
      "The same inspection. The pipe's condition picks the method, not a preference.",
  },
];

const feasibility = [
  {
    icon: Camera,
    title: "Camera Run and Locate",
    description:
      "The lateral is inspected from the cleanout and the line is traced so its route and depth are known rather than assumed. The footage shows the material, the fault, and whether the pipe still holds its grade.",
    features: [
      "Route and Depth Traced",
      "Fault Located to the Foot",
      "Grade and Bellies Assessed",
      "Footage Shown to You",
    ],
  },
  {
    icon: Wrench,
    title: "Access Point Assessment",
    description:
      "Trenchless replacement only works if pits can be placed where the method needs them. We check what sits above the line at each end — hardscape, utilities, planting, structures — before committing to the approach.",
    features: [
      "Pit Locations Identified",
      "Utility Conflicts Checked",
      "Surface Above Pits Assessed",
      "Locations Walked With You",
    ],
  },
  {
    icon: FileText,
    title: "Permit and Inspection Check",
    description:
      "Sewer lateral replacement is permitted work in most Riverside County cities, and some require an inspection before backfill. We confirm what your jurisdiction requires and coordinate it rather than leaving it to you.",
    features: [
      "Jurisdiction Requirements Confirmed",
      "Permit Coordination Available",
      "Inspection Scheduled Where Required",
      "Fees Listed as Pass-Through",
    ],
  },
  {
    icon: Shield,
    title: "Method Recommendation",
    description:
      "Only after those three steps do we name a method. Sometimes that is pipe bursting. Sometimes it is conventional excavation, because the line needs its grade reset or the failure sits where a pull cannot reach.",
    features: [
      "Honest Method Call",
      "Alternatives Explained",
      "Trade-offs Stated Plainly",
      "No Pressure to Proceed",
    ],
  },
];

const quoteIncludes = [
  "The method recommended, and why the camera findings point to it",
  "Length of the run being replaced and the pipe material going in",
  "Access pit locations, agreed with you before any excavation",
  "Restoration scope at each pit — what is put back and to what standard",
  "Permit and municipal inspection fees, listed as a pass-through line",
  "The expected schedule for your specific job",
  "A total price that does not change without your written approval",
];

const benefits = [
  {
    icon: FileText,
    title: "The Quote Is the Deliverable",
    description:
      "Before anything is dug, you get the method, the scope, the restoration standard, and the price in writing. If conditions change once the pits are open, we stop and get written approval.",
  },
  {
    icon: Shield,
    title: "Feasibility Before Commitment",
    description:
      "Trenchless replacement is confirmed feasible on your line before it is sold to you. Where it is not the right call, we say so and quote the method that is.",
  },
  {
    icon: DollarSign,
    title: "Published Pricing to Compare Against",
    description:
      "Conventional sewer line replacement is published on our pricing page so you have a reference point rather than a number with no context around it.",
  },
  {
    icon: Award,
    title: "30+ Years of Local Laterals",
    description:
      "Clay in the older tracts, cast iron in mid-century builds, Orangeburg where it still turns up — three decades of Riverside County sewer work informs the recommendation.",
  },
];

const faqs = [
  {
    question:
      "How is trenchless replacement different from a conventional sewer replacement?",
    answer:
      "The pipe being installed is often similar; what differs is how it gets into the ground. Conventional replacement opens a trench along the full length of the lateral, lifts out the old pipe, lays the new one, then backfills and restores every surface that was cut. Trenchless replacement works through compact access pits at each end, drawing the new pipe along the existing path. The practical difference for a homeowner is the restoration bill and the state of the yard afterward — but trenchless is only an option where the pipe's route and grade are sound enough to follow.",
  },
  {
    question: "How do you determine whether my line can be done trenchlessly?",
    answer:
      "Three checks, in order. First, the camera run establishes the pipe's material, depth, route, and whether it still holds grade — a line sagging into a belly cannot simply be replaced along its own path, because the sag would be preserved. Second, we assess whether access pits can actually be placed where the method needs them without cutting the surfaces you were trying to protect, and whether other utilities sit too close. Third, we confirm what permit and inspection your city requires. Only then is a method recommended. If any of the three rules trenchless out, we tell you and quote conventional excavation instead.",
  },
  {
    question: "What does the written quote include?",
    answer:
      "The recommended method and the camera findings behind it, the length of the run and the pipe going in, the access pit locations, the restoration scope at each pit and the standard it will be put back to, permit and inspection fees listed as a separate pass-through line, the expected schedule for your job, and the total price. The price does not change without your written approval — if conditions change once the pits are open, we stop, explain, and wait for your sign-off before continuing.",
  },
  {
    question: "What does sewer line replacement cost in Murrieta?",
    answer: `Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, and access. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. The camera inspection that establishes which applies runs ${approvedPricing.cameraInspection}. Pipe bursting is quoted per project rather than from a standard rate. Your own number comes in writing after the inspection, and there is no trip fee for the visit.`,
  },
  {
    question: "Will my driveway or patio have to be cut?",
    answer:
      "Usually not with trenchless replacement, which is much of the reason homeowners ask about it. The surface above the run stays in place; disruption is concentrated at the access pits. The exception is when a pit has to land in hardscape because that is where the line's end point sits — and that is identified during the estimate, not discovered on the day. Where a cut is unavoidable, the restoration for it is written into the quote before you approve the work.",
  },
  {
    question: "Do I need a permit to replace my sewer lateral?",
    answer: (
      <>
        In most Riverside County jurisdictions, yes — sewer lateral replacement
        is permitted work, and some cities require an inspection before the
        trench or pits are backfilled. Requirements differ between cities, so we
        confirm what applies at your address rather than generalizing. Permit
        coordination is available and the fees appear as a pass-through line on
        your quote rather than being folded into the labor. See{" "}
        <Link
          href="/services/plumbing/sewer-and-septic"
          className="text-red-400 hover:text-red-300 underline"
        >
          sewer and septic services
        </Link>{" "}
        for the wider range of sewer work we handle.
      </>
    ),
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function TrenchlessSewerReplacement() {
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
                      { label: "Trenchless Replacement" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <FileText className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Comparing Your Options
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Trenchless Sewer Line Replacement in{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Murrieta
                </span>
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                If you already know the line is being replaced, the question is
                how the project runs — where the work area sits, what gets cut,
                and what has to be put back. Here is the honest comparison
                against an open trench.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: FileText, text: "Written Quote First" },
                  { icon: Shield, text: "Feasibility Confirmed" },
                  { icon: Wrench, text: "Permit Coordination" },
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
                    Request a Replacement Quote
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
                targetFileName="trenchless/trenchless-sewer-replacement-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. technician reviewing a trenchless sewer line replacement plan with a homeowner beside a compact access pit, driveway left intact"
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
                  Comparing replacement quotes?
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
                  Written scope and price before work begins
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Comparison ── */}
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
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <FileText className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                Trenchless vs. Open Trench
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              How the Two Projects{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Actually Differ
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Both approaches end with a new sewer lateral in the ground. What
              separates them is the work area, what gets removed to reach the
              pipe, and what has to be restored afterward. Neither wins every
              job — see{" "}
              <Link
                href="/services/plumbing/pipe-bursting"
                className="text-red-400 hover:text-red-300 underline"
              >
                pipe bursting
              </Link>{" "}
              for the trenchless method itself, or the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless overview
              </Link>{" "}
              if you are not yet sure replacement is needed.
            </p>
          </div>

          {/* Comparison table — scrolls horizontally on small screens */}
          <div className="overflow-x-auto mb-16">
            <table className="w-full min-w-[720px] border-collapse glassmorphism-dark rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-black/40">
                  <th className="text-left text-white font-bold p-5 border-b border-white/10 w-1/5">
                    Factor
                  </th>
                  <th className="text-left text-blue-300 font-bold p-5 border-b border-white/10 w-2/5">
                    Trenchless Replacement
                  </th>
                  <th className="text-left text-gray-300 font-bold p-5 border-b border-white/10 w-2/5">
                    Open Trench Replacement
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white/[0.02]" : ""}
                  >
                    <td className="align-top p-5 border-b border-white/5 text-white font-semibold">
                      {row.factor}
                    </td>
                    <td className="align-top p-5 border-b border-white/5 text-gray-300">
                      {row.trenchless}
                    </td>
                    <td className="align-top p-5 border-b border-white/5 text-gray-300">
                      {row.openTrench}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Feasibility cards */}
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              How Feasibility Gets Determined
            </h3>
            <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Four steps, in this order, before a method is named or a price is
              quoted.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 animate-slide-up">
            {feasibility.map((step, index) => {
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

          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Replacement in {PROJECT_EXAMPLE.city}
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

      {/* ── What the Quote Includes ── */}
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
          <div className="glassmorphism-dark rounded-3xl p-8 sm:p-12 border border-white/10 shadow-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
                  <FileText className="h-5 w-5 text-green-400" />
                  <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                    The Written Quote
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                  What You Get Before Anything Is Dug
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  A sewer replacement quote that lists only a total is not
                  enough to compare against another contractor&apos;s. Ours
                  itemizes the parts that actually vary between bids.
                </p>
                <div className="space-y-4 text-gray-300">
                  {quoteIncludes.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                      <span>{item}</span>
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
              <div>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-luxury w-full h-96">
                  <Image
                    src="/GardnerEmployeCustomerEstimate.webp"
                    alt="Gardner Plumbing Co. technician reviewing a written sewer replacement estimate with a Riverside County homeowner"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl" />
                </div>
              </div>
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
                  src="/gardnercrewarrival.webp"
                  alt="Gardner Plumbing Co. crew arriving for a sewer line replacement in Riverside County"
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
                    <div className="text-white font-bold text-sm">
                      CSLB #1073177
                    </div>
                    <div className="text-gray-300 text-xs">
                      Licensed, Bonded &amp; Insured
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
                A Scope You Can{" "}
                <span className="text-gradient bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  Actually Compare
                </span>
              </h2>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed text-[16px]">
                Sewer replacement is one of the larger plumbing projects a
                homeowner will approve, and the quotes are notoriously hard to
                compare because contractors scope them differently. Gardner
                Plumbing Co. itemizes the method, the restoration standard, and
                the permit handling so you can set our quote beside another one
                and see where they actually differ. 30+ years in Riverside
                County, 900+ five-star Google reviews, CSLB #1073177.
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
                  <FileText className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  Request a Replacement Quote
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
              Sewer Line Replacement{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Across Riverside County
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta and serve 20 cities across Riverside
              County and neighboring communities. Permit requirements differ by
              jurisdiction — call to confirm coverage and what applies at your
              address.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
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
              Replacement{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Questions and Answers
              </span>
            </h2>
            <p className="text-[16px] text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Feasibility, permits, restoration, and what belongs in a quote you
              can compare.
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
              Request a Replacement Quote
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              We inspect the line, confirm whether trenchless is feasible on
              your property, and give you an itemized written quote — method,
              restoration scope, permits, and schedule — before anything is
              opened up.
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
                Request a Quote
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
