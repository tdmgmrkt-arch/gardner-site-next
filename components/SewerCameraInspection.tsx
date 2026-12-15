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
  Award,
  HelpCircle,
  MapPin,
  AlertTriangle,
  Camera,
  FileText,
  Clock,
  Home,
} from "lucide-react";
import { ImagePromptPlaceholder } from "./ImagePromptPlaceholder";
import {
  serviceAreas,
  cityLinks,
  approvedPricing,
} from "@/data/trenchlessCluster";

// ─── Image prompts (seo/trenchless-image-prompts/phase-2-supporting-services.md) ───

const HERO_PROMPT =
  "Close photo over a plumbing technician's shoulder as they watch a handheld inspection monitor showing the dark circular interior of a sewer pipe, fine tree roots visible entering at a joint on screen. The camera cable reel sits on the grass beside an open cleanout. Technician wears a light gray button-up work shirt with a red patch on the left chest and a dark navy ball cap. Residential side yard, hard midday directional sunlight with the monitor screen clearly legible. Documentary photography, 50mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no visible equipment branding or model names on the monitor or reel, no unreadable blown-out screen, no gore or graphic waste imagery, no hi-vis vest, no hard hat, no text overlay, no watermark, no cartoon, no fake-looking CGI pipe interior";

const HERO_REF =
  "Attach the two real Gardner team reference photos (provided 2026-06-12) — uniform & likeness reference. Don't describe face, age, or ethnicity.";

const FINDINGS_PROMPT =
  "Split-scene image, single frame divided at vertical center, matched lighting. LEFT HALF: camera view inside a sewer pipe showing fine tree roots entering through a cracked joint, dark pipe wall, realistic inspection-camera look with slight fisheye. RIGHT HALF: camera view inside a clean, clear pipe of the same diameter with an unobstructed run into the distance. Technical documentation style, no people, no hands.";

const FINDINGS_NEGATIVE =
  "no people, no hands, no text overlay, no split-screen border artifact, no graphic waste, no watermark, no cartoon, no mismatched lighting between halves";

/** Verified job for this page — see seo/trenchless-cluster-architecture.md §8. */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

// ─── Data ────────────────────────────────────────────────────────────────────

const reveals = [
  {
    icon: Camera,
    title: "Root Intrusion",
    description:
      "Fine roots entering at a joint are the single most common finding on older Riverside County laterals. The camera shows how far in they reach and whether the joint itself has cracked around them.",
    features: [
      "Entry Point Located",
      "Extent of Mass Shown",
      "Joint Condition Assessed",
      "Regrowth Risk Explained",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Cracks, Offsets & Collapse",
    description:
      "Structural damage decides which repairs are even possible. A hairline crack, a section that has shifted out of alignment, and a fully collapsed run are three different jobs with three different prices.",
    features: [
      "Crack vs. Offset vs. Collapse",
      "Severity Graded",
      "Rules Methods In or Out",
      "Located to the Foot",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Bellies and Standing Water",
    description:
      "A belly is a sag where the line has lost its fall and water pools instead of draining. It matters more than most homeowners expect: a belly cannot be fixed by lining or bursting, because both follow the existing path.",
    features: [
      "Sag Depth Observed",
      "Explains Repeat Backups",
      "Rules Out Trenchless",
      "Grade Correction Scoped",
    ],
  },
  {
    icon: FileText,
    title: "Pipe Material and Age",
    description:
      "Clay, cast iron, Orangeburg, ABS, or PVC — the material tells you what failure mode to expect and roughly how much service life is left, which is often the deciding factor between repairing and replacing.",
    features: [
      "Material Identified",
      "Failure Mode Explained",
      "Remaining Life Discussed",
      "Replacement Timing Advised",
    ],
  },
];

const youReceive = [
  "A walkthrough of the footage on the monitor while the camera is still in the line",
  "The location of the fault, measured along the run from the cleanout",
  "The pipe material and diameter, and the condition of the joints",
  "A plain explanation of whether this is a cleaning problem or a structural one",
  "The repair options that your specific findings actually allow — and the ones they rule out",
  "A written estimate for whichever option you choose, before any work is scheduled",
];

const whenToGet = [
  "Buying a home — especially one built before 1990 or with mature trees between the house and street",
  "The main line has backed up more than once, or a clog returned within months of being cleared",
  "Multiple fixtures gurgle or drain slowly at the same time",
  "Sewage odor in the yard, or a patch of lawn that stays damp and green",
  "Before paying for hydro jetting, so the line is confirmed sound enough to take it",
  "Before approving any trenchless quote — no honest method recommendation happens without one",
  "A contractor has quoted a full replacement and you want the finding verified",
];

const benefits = [
  {
    icon: Camera,
    title: "You Watch It With Us",
    description:
      "The footage is reviewed on the monitor with you there, while the camera is still in the line. You see the same picture the technician is working from, not a summary of it afterward.",
  },
  {
    icon: DollarSign,
    title: "Published Inspection Price",
    description: `A sewer camera inspection runs ${approvedPricing.cameraInspection}. The figure is on our pricing page, not quoted differently depending on what we find in the line.`,
  },
  {
    icon: Shield,
    title: "Diagnosis, Not a Sales Call",
    description:
      "Sewer work is where pressure selling is most common, because the homeowner cannot see the problem. An inspection that finds a cleaning issue gets reported as a cleaning issue.",
  },
  {
    icon: Award,
    title: "30+ Years Reading Local Lines",
    description:
      "Clay in the older tracts, cast iron in mid-century builds, Orangeburg where it still turns up — three decades of Riverside County laterals behind the interpretation.",
  },
];

const faqs = [
  {
    question: "How does a sewer camera inspection work?",
    answer:
      "A waterproof camera on a flexible cable is fed into the sewer lateral, normally through the cleanout outside the house. As it travels, it sends live video to a monitor and a transmitter in the camera head lets the technician trace the line's route and depth from above ground. That means two things come out of the visit: a picture of the pipe's interior condition, and a map of where the pipe actually runs — which is what makes it possible to plan access points later without guessing.",
  },
  {
    question: "What does a sewer camera inspection cost in Murrieta?",
    answer: `A sewer camera inspection runs ${approvedPricing.cameraInspection}. That is a published figure on our pricing page rather than a number that moves depending on what the camera finds. There is no trip fee for the visit. If the inspection leads to work, you get a written estimate for that work before anything is scheduled, and the price on the estimate is the price on the invoice.`,
  },
  {
    question: "What do I actually get at the end of it?",
    answer:
      "A walkthrough of the footage on the monitor while the camera is still in the line, the location of the fault measured along the run, the pipe material and diameter, the condition of the joints, and a plain explanation of whether what you have is a cleaning problem or a structural one. Then the repair options your findings actually allow — including the ones they rule out, which is often the more useful half. Anything you choose to proceed with gets a written estimate first.",
  },
  {
    question: "Should I get an inspection before buying a house?",
    answer:
      "For an older home, it is one of the highest-value checks available, and a standard home inspection does not include it — the lateral is invisible to a general inspector. A failed sewer line discovered after closing is the homeowner's problem, and replacement runs into the thousands. Homes built before 1990, properties with mature trees between the house and the street, and anything with a history of slow drains are the strongest candidates. The findings also give you something concrete to negotiate with before closing.",
  },
  {
    question: "Can the camera find where the pipe runs, not just what is wrong?",
    answer:
      "Yes, and this is the part homeowners tend not to know about. A transmitter in the camera head is tracked from the surface with a locator, which marks the line's route and depth. That matters for any work that follows: trenchless methods need access pits placed at specific points, and conventional excavation needs to know what it is digging toward. Locating also avoids the expensive mistake of opening ground in the wrong place.",
  },
  {
    question: "Is a camera inspection worth it if my drain is just slow?",
    answer: (
      <>
        For a single slow fixture, usually not — that is a localized clog and a
        drain cleaning is the right first step. The inspection earns its cost
        when the symptom points at the main line: several fixtures slow at once,
        a toilet that gurgles when the washer drains, or a clog that came back
        within months. It is also worth doing before paying for{" "}
        <Link
          href="/services/plumbing/hydro-jetting"
          className="text-red-400 hover:text-red-300 underline"
        >
          hydro jetting
        </Link>
        , because jetting a pipe that is already cracked can make the damage
        worse.
      </>
    ),
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function SewerCameraInspection() {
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
                        label: "Trenchless Sewer",
                        href: "/services/plumbing/trenchless-sewer-repair",
                      },
                      { label: "Sewer Camera Inspection" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Camera className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Diagnostics
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Sewer Camera Inspection in Murrieta —{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Stop Guessing
                </span>{" "}
                About the Line
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                A camera run from the cleanout turns a hunch about your sewer
                line into a finding you can act on — what is wrong, where it
                sits, and which repairs are actually possible.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Camera, text: "Watch the Footage With Us" },
                  {
                    icon: DollarSign,
                    text: `${approvedPricing.cameraInspection}`,
                  },
                  { icon: Shield, text: "Findings, Not a Sales Pitch" },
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
                    Book an Inspection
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
                targetFileName="trenchless/sewer-camera-inspection-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. technician reviewing sewer camera footage showing root intrusion at a pipe joint during an inspection in Murrieta"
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
                  Been quoted a full sewer replacement?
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
                  Get the finding verified before you approve the work
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What the Camera Reveals ── */}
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
              <Camera className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                What the Camera Shows
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Findings That{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Decide the Repair
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              An inspection is not a formality before a quote — it is what makes
              the quote honest. These four findings are the ones that change
              which repairs are possible at all. See the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless overview
              </Link>{" "}
              for how each one maps to a method.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 animate-slide-up">
            {reveals.map((item, index) => {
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

          {/* What you receive + findings image */}
          <div className="glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  What You Get From the Visit
                </h3>
                <div className="space-y-4 text-gray-300">
                  {youReceive.map((item, idx) => (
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
                  targetFileName="trenchless/sewer-camera-inspection-findings.webp"
                  prompt={FINDINGS_PROMPT}
                  negativePrompt={FINDINGS_NEGATIVE}
                  altText="Side-by-side sewer camera views showing root intrusion at a cracked joint before service and a clear unobstructed pipe after"
                  className="w-full h-64 rounded-2xl"
                />
              </div>
            </div>
          </div>

          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Inspection in {PROJECT_EXAMPLE.city}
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

      {/* ── When To Get One ── */}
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
                <Home className="h-5 w-5 text-green-400" />
                <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  When It Is Worth It
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
                When to Book One — and When Not To
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                A single slow sink does not need a camera. These situations do,
                because the cost of guessing wrong is measured in thousands.
              </p>
              <div className="space-y-4 text-gray-300">
                {whenToGet.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury h-96 lg:h-[520px]">
                <Image
                  src="/gardnertecharrival2.webp"
                  alt="Gardner Plumbing Co. technician arriving to run a sewer camera inspection at a Riverside County home"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[center_30%] rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-3xl" />
              </div>
              <div className="absolute bottom-6 left-6 glassmorphism-dark rounded-2xl p-4 border border-white/20 shadow-luxury bg-black/60 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">
                      {approvedPricing.cameraInspection}
                    </div>
                    <div className="text-gray-300 text-xs">
                      Published Inspection Price
                    </div>
                  </div>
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
              An Inspection You Can Trust the Result Of
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Gardner Plumbing Co. has been reading Riverside County sewer lines
              for 30+ years under CSLB #1073177, backed by 900+ five-star Google
              reviews.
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
                <Camera className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Book an Inspection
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
              Camera Inspections{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Across Riverside County
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta and serve 20 cities across Riverside
              County and neighboring communities.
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
              Camera Inspection{" "}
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
              Book a Sewer Camera Inspection
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              {approvedPricing.cameraInspection}, no trip fee, and you watch the
              footage with the technician. Whatever comes next gets a written
              estimate before it is scheduled.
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
                Book an Inspection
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
