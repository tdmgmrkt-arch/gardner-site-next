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
  approvedPricing,
} from "@/data/trenchlessCluster";

// ─── Image prompts (sourced from seo/trenchless-image-prompts/phase-1-core-trio.md) ───

const HERO_PROMPT =
  "Photo of a plumbing technician kneeling on a residential front lawn beside an open sewer cleanout, holding a cable-mounted inspection camera reel and looking at a small monitor propped on the grass. The lawn is intact — no trench, no excavation. Technician wears a light gray button-up work shirt with a red patch on the left chest, navy work pants, dark navy ball cap, black work boots. Southern California suburban home with stucco exterior and drought-tolerant landscaping behind. Hard midday directional sunlight, documentary photography, 50mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no stock photo look, no safety vest, no hi-vis orange or yellow, no white hard hat, no open trench, no backhoe, no visible equipment branding or logos, no text overlay, no watermark, no cartoon, no illustration, no excessive lens flare";

const HERO_REF =
  "Attach the two real Gardner team reference photos (provided 2026-06-12) — uniform & likeness reference. Don't describe face, age, or ethnicity.";

/**
 * Verified project example for this page.
 *
 * The campaign brief requires a real job on every service page — inspection
 * finding, method chosen, restoration. The client has not supplied one yet
 * (see seo/trenchless-cluster-architecture.md §8). The section renders only
 * once this object is populated; nothing is invented in the meantime.
 */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

// ─── Data ────────────────────────────────────────────────────────────────────

const methods = [
  {
    icon: Camera,
    title: "Camera Inspection First",
    description:
      "No honest trenchless recommendation happens before the line is seen. A camera run from the cleanout shows what is actually wrong — roots at a joint, a crack, an offset, a belly holding water, or a full collapse — and where along the run it sits.",
    features: [
      "Locates the Fault to the Foot",
      "Identifies Pipe Material",
      "Rules Methods In or Out",
      "Findings Shown to You",
    ],
  },
  {
    icon: Wrench,
    title: "Pipe Bursting",
    description:
      "Where the existing lateral is beyond rehabilitation, a bursting head is pulled through the old pipe, breaking it outward while drawing a new continuous HDPE pipe into the same path. Access pits at each end replace a trench down the length.",
    features: [
      "Replaces the Full Run",
      "Can Upsize the Diameter",
      "Handles Collapsed Pipe",
      "Two Access Pits, Not a Trench",
    ],
  },
  {
    icon: Shield,
    title: "Trenchless Replacement Planning",
    description:
      "Some homeowners already know the line is being replaced and need to compare how the project runs. We map the work area, the access points, and what gets restored afterward against what an open trench would involve.",
    features: [
      "Work Area Mapped First",
      "Access Points Agreed Up Front",
      "Restoration Scope in Writing",
      "Compared Against Open Trench",
    ],
  },
  {
    icon: Droplets,
    title: "When Open Excavation Is Right",
    description:
      "Trenchless is not always the answer. A severe belly, a failed connection at the main, or a line that has separated at an offset can need conventional excavation. We will tell you when digging is the better repair rather than sell a method that will not hold.",
    features: [
      "Honest Method Recommendation",
      "Belly and Offset Assessment",
      "Spot Repair Where It Fits",
      "Full Replacement When Needed",
    ],
  },
];

const benefits = [
  {
    icon: Camera,
    title: "Diagnosis Before a Quote",
    description:
      "The camera inspection comes first and the findings are shown to you on the monitor. You see the same picture the technician is working from before any method is recommended.",
  },
  {
    icon: DollarSign,
    title: "Written Estimate Before Work Begins",
    description:
      "The price on the written estimate is the price on the invoice. If conditions change once the pits are open, we stop, explain, and get your written approval before continuing.",
  },
  {
    icon: Shield,
    title: "Licensed, Bonded & Insured",
    description:
      "Sewer lateral work is licensed plumbing work. Gardner Plumbing Co. holds CSLB #1073177. Permit coordination is available where your city requires it, listed as a pass-through line on the quote.",
  },
  {
    icon: Award,
    title: "30+ Years on Local Sewer Lines",
    description:
      "Clay laterals in older Riverside and Hemet neighborhoods, cast iron in mid-century tracts, and the root pressure that comes with mature street trees — these are the lines our crews have worked on for three decades.",
  },
];

const warningSigns = [
  "Multiple fixtures backing up at the same time, not just one drain",
  "Toilets gurgling when the washing machine or tub drains",
  "Sewage odor in the yard, or a patch of lawn that is greener and damper than the rest",
  "Repeat main-line clogs that return within months of being cleared",
  "Slow drainage throughout the house that snaking no longer fixes",
  "Sinkholes, soft spots, or settling along the line's path",
  "A home built before 1990 with mature trees between the house and the street",
  "Sewage surfacing at the cleanout",
];

const faqs = [
  {
    question: "What is trenchless sewer repair, and will my line qualify?",
    answer:
      "Trenchless sewer repair replaces or rehabilitates a sewer lateral through small access points at each end of the run instead of a trench dug along its full length. Whether your line qualifies depends on what the camera finds. A lateral that is cracked, root-intruded, or corroded but still holding its line and shape is usually a trenchless candidate. A line with a significant belly holding standing water, a severe offset where two sections have separated, or a failure right at the connection to the city main may need conventional excavation at that point. This is why no method is recommended before the inspection — the pipe's condition decides, not a preference.",
  },
  {
    question: "Does trenchless really mean no digging at all?",
    answer:
      "No, and any contractor promising zero digging is overselling it. Trenchless means the excavation is confined to compact access pits — typically one near the house and one near the connection point — rather than a continuous trench running the length of the lawn. The difference on a typical residential lateral is substantial: a few square feet of disturbed ground instead of the entire run, with driveways, patios, and mature landscaping usually left intact. But the pits are real excavation and they are part of every trenchless job.",
  },
  {
    question: "How do you decide between repairing the line and replacing it?",
    answer:
      "The camera inspection decides it. If the damage is localized — a single cracked section, one root-intruded joint, a short damaged run — a spot repair or rehabilitation of that section is often the right answer and the less expensive one. If the pipe is failing along its length, if the material itself has deteriorated the way Orangeburg and older clay do, or if repeated repairs have already been made, replacing the full run is the repair that actually lasts. We show you the footage and explain which category your line falls into before quoting.",
  },
  {
    question: "What does trenchless sewer work cost in Murrieta?",
    answer: `A sewer camera inspection runs ${approvedPricing.cameraInspection}. Trenchless sewer line repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. Conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, which typically works out to ${approvedPricing.traditionalReplacementProject} for a complete residential line depending on length, depth, and access. Pipe bursting is quoted per project rather than from a standard rate, because length, depth, pit placement, and surface restoration move the number more than footage alone does. Every job gets a written estimate before work begins, and there is no trip fee for the visit.`,
  },
  {
    question: "How long does the work take?",
    answer:
      "It depends on the length of the run, how deep the lateral sits, where the access pits can go, and whether a permit and municipal inspection are required in your city. Rather than quote a schedule before seeing the line, we put the expected timeline for your specific job in the written estimate alongside the price, so you know what to plan around before anything is opened up.",
  },
  {
    question: "Does trenchless work on clay, cast iron, or Orangeburg pipe?",
    answer:
      "All three are common in Riverside County and all three are frequently replaced using trenchless methods. Clay laterals, standard in homes built through the 1970s, crack at the joints and admit roots — they are among the most common pipe bursting candidates. Cast iron corrodes from the inside and loses wall thickness over decades. Orangeburg, a bituminized fiber pipe used in some post-war construction, deforms and collapses as it ages and is essentially always a replacement rather than a repair. What matters is not only the material but the pipe's current geometry, which is what the camera establishes.",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function TrenchlessSewerRepair() {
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
            {/* Left Column — Content */}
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
                      { label: "Trenchless Sewer Repair" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Droplets className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Trenchless Sewer &amp; Pipe Services
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Trenchless Sewer Repair in Murrieta —{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Without Trenching
                </span>{" "}
                the Whole Yard
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                If the main line keeps backing up, the question is what is
                actually wrong with the pipe — and whether it can be fixed
                through access points instead of a trench across the lawn. We
                run the camera first, then tell you which it is.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Camera, text: "Camera Inspection First" },
                  { icon: Shield, text: "Licensed & Insured" },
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
                    Request an Inspection
                  </span>
                </Button>
              </div>
            </div>

            {/* Right Column — Hero Image */}
            <div className="relative group animate-slide-up">
              <ImagePromptPlaceholder
                slot="hero"
                aspectRatio="5 / 3"
                targetWidth={1000}
                targetHeight={600}
                targetFileName="trenchless/trenchless-sewer-repair-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. technician running a sewer camera inspection from a cleanout on an intact Murrieta front lawn before recommending trenchless repair"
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
                  Sewage backing up right now?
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
                  24/7 emergency dispatch — no trip fee
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Method Overview ── */}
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
                How the Options Compare
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Paths for a{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Failing Sewer Line
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Trenchless sewer repair restores or replaces a sewer lateral
              through compact access points rather than a trench running the
              length of the yard. Which path fits your line is decided by the
              camera inspection, not by preference. Explore{" "}
              <Link
                href="/services/plumbing/pipe-bursting"
                className="text-red-400 hover:text-red-300 underline"
              >
                pipe bursting
              </Link>
              ,{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-replacement"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless replacement
              </Link>
              , or the full range of{" "}
              <Link
                href="/services/plumbing/sewer-and-septic"
                className="text-red-400 hover:text-red-300 underline"
              >
                sewer and septic services
              </Link>
              .
            </p>
          </div>

          {/* Methods Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 animate-slide-up">
            {methods.map((method, index) => {
              const IconComponent = method.icon;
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
                        {method.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="px-6 pb-8">
                      <p className="text-gray-300 mb-6 leading-relaxed text-center group-hover:text-gray-200 transition-colors duration-300">
                        {method.description}
                      </p>
                      <ul className="space-y-2">
                        {method.features.map((feature, idx) => (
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

          {/* Warning signs block */}
          <div className="glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Signs the Problem Is the Line, Not the Drain
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  A single slow fixture is a localized clog. When these show up
                  instead, the main lateral is the suspect and a camera
                  inspection is the next step.
                </p>
                <div className="space-y-4 text-gray-300">
                  {warningSigns.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-luxury w-full h-96">
                  <Image
                    src="/gardnerhydrojetservice.webp"
                    alt="Gardner Plumbing Co. technician servicing a main sewer line at a Riverside County home"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-2xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Verified project example — renders only once the client supplies one */}
          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Job in {PROJECT_EXAMPLE.city}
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

      {/* ── Why Choose Us ── */}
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            {/* Left Column — Image */}
            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury group-hover:shadow-2xl transition-all duration-500 h-96 lg:h-full lg:min-h-[600px]">
                <Image
                  src="/gardnertecharrival.webp"
                  alt="Gardner Plumbing Co. technician arriving for a sewer line inspection in Murrieta"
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
                    <div className="text-white font-bold text-sm">30+ Years</div>
                    <div className="text-gray-300 text-xs">
                      On Riverside County Sewer Lines
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column — Content */}
            <div>
              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  Why Homeowners Choose Us
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 drop-shadow-lg leading-tight">
                Diagnosis First,{" "}
                <span className="text-gradient bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  Then a Method
                </span>
              </h2>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed text-[16px]">
                Gardner Plumbing Co. has worked on sewer laterals across
                Riverside County and neighboring communities for 30+ years,
                backed by 900+ five-star Google reviews and CSLB #1073177. Sewer
                work is the part of plumbing where the temptation to sell a
                method before diagnosing the problem is strongest — which is
                exactly why the camera goes in first and the footage gets shown
                to you. See{" "}
                <Link
                  href="/transparent-pricing"
                  className="text-red-400 hover:text-red-300 underline"
                >
                  transparent pricing
                </Link>{" "}
                for published ranges on inspection and sewer work.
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
                  Request an Inspection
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
                radial-gradient(ellipse at bottom, #374151 0%, #1f2937 50%, #111827 100%),
                linear-gradient(135deg, #2c2c2c 0%, #374151 50%, #1f2937 100%)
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
              Trenchless Sewer Service{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Across Riverside County
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta and serve 20 cities across Riverside
              County and neighboring communities. Sewer work needs confirmed
              coverage and sometimes a city permit, so call to confirm
              availability and permit requirements for your address.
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

          <div className="text-center">
            <div className="glassmorphism-dark rounded-2xl p-8 border border-white/10 shadow-luxury inline-block">
              <h3 className="text-2xl font-bold text-white mb-4">
                Don&apos;t See Your Area?
              </h3>
              <p className="text-gray-300 mb-6">
                Call to confirm coverage for your address before scheduling
                sewer work.
              </p>
              <a href="tel:9512464337" className="w-full sm:w-auto">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 rounded-xl shadow-lg">
                  <span className="flex items-center justify-center gap-3">
                    <Phone className="h-5 w-5" />
                    Check Service Area
                  </span>
                </Button>
              </a>
            </div>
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
              Trenchless Sewer Repair{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Questions and Answers
              </span>
            </h2>
            <p className="text-[16px] text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Straight answers about what trenchless can and cannot do, how the
              method gets chosen, and what the work costs in Murrieta and across
              Riverside County.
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

          <div className="glassmorphism-dark rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 shadow-luxury hover-lift animate-fade-in">
            <div className="text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center shadow-glow">
                  <HelpCircle className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Still Deciding?
                </h3>
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                The fastest way to a real answer is a camera inspection — it
                turns a guess about your sewer line into a findings report you
                can act on. Call{" "}
                <Link
                  href="tel:9512464337"
                  className="text-red-400 hover:text-red-300 underline"
                >
                  (951) 246-4337
                </Link>
                .
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                <Link href="/blog/trenchless-sewer-repair-lining-vs-bursting">
                  <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3 sm:py-4 transition-all duration-300 rounded-xl shadow-lg border border-blue-400/20 group">
                    <span className="flex items-center justify-center gap-3">
                      <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform duration-300" />
                      Lining vs. Bursting Guide
                    </span>
                  </Button>
                </Link>
                <Link href="/contact-us">
                  <Button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-3 sm:py-4 transition-all duration-300 rounded-xl shadow-lg border border-red-400/20 group">
                    <span className="flex items-center justify-center gap-3">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 group-hover:scale-110 transition-transform duration-300" />
                      Contact Us
                    </span>
                  </Button>
                </Link>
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
              Find Out What Is Actually Wrong With the Line
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              A camera inspection ends the guessing. You see the footage, you
              get the findings, and you get a written estimate before any work
              begins — with no trip fee for the visit.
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
                Request an Inspection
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
