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

// ─── Image prompts (seo/trenchless-image-prompts/phase-2-supporting-services.md) ───

const HERO_PROMPT =
  "Photo of a plumbing technician standing at the edge of a narrow open excavation in a residential front yard, roughly two feet wide, with a new length of pipe staged on the grass beside it on a protective tarp. Excavated soil is neatly contained on tarps rather than spread across the lawn. Technician wears a light gray button-up work shirt with a red patch on the left chest, navy work pants, dark navy ball cap, black work boots. Stucco home and drought-tolerant landscaping behind, hard midday directional sunlight. Documentary photography, 35mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no wrecked or churned-up lawn, no heavy excavator dominating the frame, no visible equipment branding, no hi-vis vest, no hard hat, no text overlay, no watermark, no cartoon, no standing sewage, no mud slick";

const HERO_REF =
  "Attach the two real Gardner team reference photos (provided 2026-06-12) — uniform & likeness reference. Don't describe face, age, or ethnicity.";

/** Verified job for this page — see seo/trenchless-cluster-architecture.md §8. */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

// ─── Data ────────────────────────────────────────────────────────────────────

const whenReplace = [
  {
    icon: AlertTriangle,
    title: "Broken or Collapsed Line",
    description:
      "A lateral that has cracked open or caved in is no longer carrying waste reliably, and no amount of cleaning changes that. A collapse also blocks most trenchless methods, because nothing can be pulled through a run that has closed up.",
    features: [
      "Cleaning Will Not Hold",
      "Often Rules Out Lining",
      "Severity Graded on Camera",
      "Full Run Assessed",
    ],
  },
  {
    icon: Wrench,
    title: "Material at End of Life",
    description:
      "Orangeburg deforms and collapses as it ages and is effectively always a replacement. Old clay cracks at every joint. Cast iron corrodes from the inside out. Once the material itself is failing, repairing one spot just relocates the next failure.",
    features: [
      "Orangeburg, Clay, Cast Iron",
      "Failure Mode Explained",
      "Whole-Run Economics",
      "Remaining Life Discussed",
    ],
  },
  {
    icon: Camera,
    title: "Bellies and Lost Grade",
    description:
      "A belly is a sag where the pipe has lost its fall and holds standing water. It is the one finding that trenchless cannot solve — both lining and bursting follow the existing path, so the sag survives. Correcting grade means excavating.",
    features: [
      "Grade Reset Required",
      "Trenchless Ruled Out",
      "Explains Repeat Backups",
      "Scope Defined on Camera",
    ],
  },
  {
    icon: FileText,
    title: "Repeat Repairs Already Done",
    description:
      "A lateral that has been spot-repaired more than once is telling you something. At some point the running total of repairs exceeds the cost of replacing the run, and continuing to patch stops making financial sense.",
    features: [
      "Repair History Reviewed",
      "Cost Comparison Shown",
      "Honest Recommendation",
      "No Pressure to Proceed",
    ],
  },
];

const methodComparison = [
  {
    factor: "How the pipe gets in",
    trenchless:
      "Drawn along the existing path from compact access pits at each end.",
    open: "Laid into a trench opened along the full length of the run.",
  },
  {
    factor: "Surface impact",
    trenchless:
      "Lawn, driveway and planting above the run normally stay in place.",
    open: "Everything sitting over the line comes up and has to be restored.",
  },
  {
    factor: "Grade correction",
    trenchless:
      "Not possible — the new pipe inherits the old route, sag included.",
    open: "Fully possible. The only way to fix a belly or reset fall.",
  },
  {
    factor: "Collapsed pipe",
    trenchless: "Bursting can often handle it; lining generally cannot.",
    open: "Always workable, since the old pipe is removed outright.",
  },
  {
    factor: "Published price",
    trenchless: `Lining ${approvedPricing.trenchlessCippPerFoot}. Bursting quoted per project.`,
    open: `${approvedPricing.traditionalReplacementPerFoot} — typically ${approvedPricing.traditionalReplacementProject} complete.`,
  },
];

const whatsIncluded = [
  "Camera inspection and line locating, so the route and depth are known before digging",
  "Permit coordination where your city requires it, with the fee as a pass-through line",
  "Protection of surfaces and containment of excavated soil on tarps rather than the lawn",
  "Removal or abandonment of the old lateral, depending on the method",
  "New pipe installed to grade, with connections tested before anything is backfilled",
  "Backfill and compaction, and restoration to the standard written into your estimate",
  "Municipal inspection scheduled where required, before the ground is closed",
];

const benefits = [
  {
    icon: FileText,
    title: "Itemised, Comparable Quote",
    description:
      "Replacement quotes are hard to compare because contractors scope them differently. Ours separates method, restoration standard, and permits so you can set it beside another bid and see where they actually differ.",
  },
  {
    icon: DollarSign,
    title: "Published Replacement Pricing",
    description: `Conventional replacement runs ${approvedPricing.traditionalReplacementPerFoot}, typically ${approvedPricing.traditionalReplacementProject} for a complete residential line. On our pricing page, not invented at the kitchen table.`,
  },
  {
    icon: Shield,
    title: "Licensed, Bonded & Insured",
    description:
      "Sewer lateral replacement is licensed plumbing work under CSLB #1073177, fully bonded and insured, with permit coordination available.",
  },
  {
    icon: Award,
    title: "Written Estimate Before Work Begins",
    description:
      "The price on the estimate is the price on the invoice. If conditions change once the ground is open, we stop, explain, and get written approval before continuing.",
  },
];

const faqs = [
  {
    question: "How do I know the line actually needs replacing, not repairing?",
    answer:
      "The camera inspection decides it, and the test is whether the failure is in one place or along the run. One cracked section with sound pipe either side is a repair. Failures at several points, a material at the end of its life like Orangeburg or old clay, corroded-through cast iron, or a belly that has lost its fall are replacements — patching one spot there simply moves the next failure down the line. We show you the footage and explain which category you are in before quoting. If it is a repair, we quote a repair.",
  },
  {
    question:
      "Should I replace it with an open trench or a trenchless method?",
    answer:
      "It depends on what the camera found, not on preference. Trenchless replacement works where the pipe's route and grade are still sound and the problem is the material — it keeps the lawn, driveway and planting in place by working from access pits at each end. Open excavation is the right answer when grade has to be corrected, when there is a severe offset, when the failure sits at the connection to the city main, or when other utilities sit too close for soil displacement to be safe. A belly in particular cannot be fixed trenchlessly, because both lining and bursting follow the existing path.",
  },
  {
    question: "What does sewer line replacement cost in Murrieta?",
    answer: `Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, access and restoration. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. Pipe bursting is quoted per project rather than from a standard rate. The camera inspection that establishes which applies runs ${approvedPricing.cameraInspection}. Your own figure comes in writing after the inspection, and there is no trip fee for the visit.`,
  },
  {
    question: "Do I need a permit, and who handles it?",
    answer:
      "In most Riverside County jurisdictions sewer lateral replacement is permitted work, and many cities require an inspection before the trench or pits are backfilled. Requirements differ between cities, so we confirm what applies at your specific address rather than generalising. We coordinate the permit and schedule the inspection, and the fees appear as a separate pass-through line on your quote rather than being folded into labour.",
  },
  {
    question: "What happens to my yard, and what gets put back?",
    answer:
      "Excavated soil goes onto tarps rather than across the lawn, and surfaces around the work area are protected while the crew is on site. Once the new line is in and tested, the ground is backfilled and compacted. What gets restored, and to what standard, is written into the estimate before you approve it — that detail is where replacement quotes most often differ from one another, so it is worth comparing line by line rather than on the total alone.",
  },
  {
    question: "Does it have to be replaced all at once?",
    answer: (
      <>
        Not always. Where the camera shows one bad section and sound pipe either
        side, a partial replacement or spot repair is legitimate and
        considerably cheaper — see{" "}
        <Link
          href="/services/plumbing/sewer-line-repair"
          className="text-red-400 hover:text-red-300 underline"
        >
          sewer line repair
        </Link>
        . Replacing the full run earns its cost when the material itself is
        failing, because a partial fix on a deteriorating lateral tends to be
        followed by another one. We will tell you which situation the footage
        shows.
      </>
    ),
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function SewerLineReplacement() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lastUpdated = "December 2026";

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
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
                        label: "Sewer & Septic",
                        href: "/services/plumbing/sewer-and-septic",
                      },
                      { label: "Sewer Line Replacement" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Wrench className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Full Line Replacement
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Sewer Line Replacement in Murrieta —{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Trench or Trenchless
                </span>
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                Broken, collapsed, or simply worn out — when a lateral has
                reached the end, the next decision is how it gets replaced. Here
                is how both methods compare and what the quote should contain.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Camera, text: "Site Assessment First" },
                  { icon: FileText, text: "Itemised Written Quote" },
                  { icon: Shield, text: "Permit Coordination" },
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
                    Request a Site Assessment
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
                targetFileName="trenchless/sewer-line-replacement-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. technician beside a narrow sewer line replacement excavation with new pipe staged and soil contained on tarps"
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
                  Comparing replacement bids?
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
                  Itemised scope so you can compare line by line
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── When Replacement Is the Answer ── */}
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
              <AlertTriangle className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                When Replacement Is the Answer
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Findings That Mean{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Replace, Not Repair
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Replacement is the bigger job and should never be the default
              recommendation. These are the findings that genuinely call for it.
              If none apply to your line, see{" "}
              <Link
                href="/services/plumbing/sewer-line-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                sewer line repair
              </Link>{" "}
              instead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 animate-slide-up">
            {whenReplace.map((item, index) => {
              const IconComponent = item.icon;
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
                        {item.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="px-6 pb-8">
                      <p className="text-gray-300 mb-6 leading-relaxed text-center group-hover:text-gray-200 transition-colors duration-300">
                        {item.description}
                      </p>
                      <ul className="space-y-2">
                        {item.features.map((feature, idx) => (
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

          {/* Method comparison table */}
          <div className="overflow-x-auto">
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
                    Open Excavation
                  </th>
                </tr>
              </thead>
              <tbody>
                {methodComparison.map((row, idx) => (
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
                      {row.open}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <Link href="/services/plumbing/trenchless-sewer-replacement">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 rounded-xl shadow-lg border border-blue-400/20">
                Compare Trenchless Replacement in Detail
              </Button>
            </Link>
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

      {/* ── What the Job Includes ── */}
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
                    Scope of Work
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                  What a Replacement Includes
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  These are the line items worth checking on any bid you
                  receive, not just ours — the differences between quotes
                  usually hide here rather than in the headline number.
                </p>
                <div className="space-y-4 text-gray-300">
                  {whatsIncluded.map((item, idx) => (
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
                    src="/gardnerteammembersunloading.webp"
                    alt="Gardner Plumbing Co. crew unloading equipment for a sewer line replacement in Riverside County"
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
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                Why Homeowners Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              A Quote You Can Set Beside Another One
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              30+ years on Riverside County sewer laterals, CSLB #1073177, and
              900+ five-star Google reviews behind the recommendation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col gap-4 p-6 glassmorphism-dark rounded-xl border border-white/10 hover:border-green-500/30 transition-all duration-300 group hover-lift"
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

          <div className="text-center mt-12">
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-3 rounded-xl shadow-lg border border-green-400/20 group"
            >
              <span className="flex items-center justify-center gap-3">
                <FileText className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Request a Site Assessment
              </span>
            </Button>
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
              jurisdiction — call to confirm what applies at your address.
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

      {/* ── FAQ ── */}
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
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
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
          </div>

          <div className="animate-slide-up">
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
              Request a Site Assessment
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              We inspect and locate the line, confirm which method your property
              actually allows, and give you an itemised written quote — method,
              restoration standard, permits and schedule — before any ground
              opens.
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
                Request an Assessment
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              Gardner Plumbing Co. · CSLB #1073177 · 30+ years · 900+ five-star
              Google reviews
            </p>
          </div>
        </div>
      </section>

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <LeadForm />
      </Modal>
    </div>
  );
}
