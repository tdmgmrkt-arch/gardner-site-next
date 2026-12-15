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

// ─── Image prompts (seo/trenchless-image-prompts/phase-2-supporting-services.md) ───

const HERO_PROMPT =
  "Photo of a plumbing technician crouched at an exterior sewer cleanout beside a residential home, feeding a drain cable into the opening with one hand while checking a handheld locator in the other. Focused diagnostic posture, lawn undisturbed. Technician wears a light gray button-up work shirt with a red patch on the left chest, navy work pants, dark navy ball cap, black work boots. Stucco wall, concrete side-yard path, hard midday directional sunlight. Documentary photography, 50mm equivalent lens. Style and likeness of attached reference image.";

const HERO_NEGATIVE =
  "no excavation, no trench, no visible equipment branding or model names, no hi-vis vest, no hard hat, no text overlay, no watermark, no cartoon, no visible sewage or waste, no stock photo smile to camera";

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

const investigation = [
  {
    icon: HelpCircle,
    title: "1. What the Symptoms Rule Out",
    description:
      "Before anything goes into the line we ask what is actually happening and when. One slow fixture points somewhere different than every fixture slowing at once. A clog that returned in six weeks points somewhere different than a first-time backup.",
    features: [
      "Which Fixtures, in What Order",
      "How Fast It Came Back",
      "Home Age and Pipe Era",
      "What Has Been Tried Already",
    ],
  },
  {
    icon: Droplets,
    title: "2. Clear It, Then Look",
    description:
      "A line full of standing water shows the camera nothing. Where there is an active blockage it gets cleared first — then the camera goes in, because the useful question is not what was stuck but why it got stuck there.",
    features: [
      "Blockage Cleared First",
      "Flow Restored",
      "Line Prepared for Camera",
      "Debris Identified",
    ],
  },
  {
    icon: Camera,
    title: "3. Camera the Line",
    description:
      "The camera establishes whether this is a maintenance problem or a structural one. Grease and soap scum mean one thing. A cracked joint with roots through it, an offset, or a belly holding water mean something else entirely.",
    features: [
      "Cause Identified",
      "Fault Located to the Foot",
      "Pipe Material Confirmed",
      "Footage Shown to You",
    ],
  },
  {
    icon: Wrench,
    title: "4. Repair or Replace",
    description:
      "Only then does the recommendation get made — and it is a genuine fork. A localized fault is a repair. A line failing along its length is a replacement. We say which, show you why, and quote it in writing.",
    features: [
      "Honest Repair vs. Replace Call",
      "Options and Trade-offs Stated",
      "Written Estimate First",
      "No Pressure to Proceed",
    ],
  },
];

const pointsToRepair = [
  "A single cracked or offset section with sound pipe either side of it",
  "Root intrusion at one or two joints, with the rest of the run intact",
  "A blockage from grease, scale, or debris with no structural damage behind it",
  "A damaged cleanout or a failed connection at a fitting",
  "Pipe that is relatively young and holding its grade along the run",
];

const pointsToReplace = [
  "Failures at multiple points along the run rather than one place",
  "A material at the end of its life — Orangeburg almost always, old clay often",
  "Cast iron that has corroded through and lost wall thickness",
  "A belly where the line has lost its fall and holds standing water",
  "A run that has already been spot-repaired more than once",
  "Repeat backups that return within months no matter how well the line is cleared",
];

const benefits = [
  {
    icon: Camera,
    title: "Diagnosis Before a Recommendation",
    description:
      "The camera goes in before a method is named. Repair and replacement differ by an order of magnitude in price, so the finding has to come first — and you see the footage.",
  },
  {
    icon: DollarSign,
    title: "Repair Quoted on Its Own Merits",
    description:
      "If your line needs a repair rather than a replacement, that is what gets quoted. The cheaper correct answer is still the correct answer.",
  },
  {
    icon: Shield,
    title: "Licensed, Bonded & Insured",
    description:
      "Sewer lateral work is licensed plumbing work under CSLB #1073177. Where your city requires a permit, we coordinate it and list the fee as a pass-through line.",
  },
  {
    icon: Award,
    title: "30-Day Callback Guarantee",
    description:
      "If the same issue recurs within 30 days of our visit, a technician returns at no charge — parts and labor covered. Part of The Gardner Promise.",
  },
];

const faqs = [
  {
    question: "How do you tell a repair from a full replacement?",
    answer:
      "The camera decides it, and the question is whether the failure is in one place or everywhere. A single cracked section with sound pipe either side of it, or roots at one or two joints, is a repair — and a much cheaper one. A line failing at multiple points, a material at the end of its service life like Orangeburg or old clay, corroded-through cast iron, or a belly where the pipe has lost its fall is a replacement, because repairing one spot just moves the next failure down the run. We show you the footage and say which category your line falls into before quoting anything.",
  },
  {
    question: "My main line keeps backing up after it gets cleared. Why?",
    answer:
      "Because clearing a blockage treats the symptom, not the reason it formed there. Roots re-enter through the same cracked joint they came through last time and regrow within roughly twelve to eighteen months. A belly keeps collecting standing water and debris no matter how thoroughly it is snaked. An offset catches material on the lip every time. If a clog has come back within months, the useful next step is a camera inspection rather than another cleaning — otherwise you are paying repeatedly for the same visit.",
  },
  {
    question: "What does sewer line repair cost in Murrieta?",
    answer: `It depends entirely on what the camera finds, which is why the inspection comes first. For reference, our published figures are ${approvedPricing.cameraInspection} for a sewer camera inspection and ${approvedPricing.hydroJetting} for hydro jetting. Trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}, and full conventional replacement runs ${approvedPricing.traditionalReplacementPerFoot}. A localized repair sits well below a replacement — that gap is exactly why we diagnose before quoting. Your own number comes in writing after the inspection, with no trip fee for the visit.`,
  },
  {
    question: "Do you dig up the yard to repair a sewer line?",
    answer: (
      <>
        Not always, and often not at all. A localized fault can sometimes be
        addressed through the cleanout or with a spot repair that opens a small
        area rather than the full run. Where the whole lateral needs replacing,{" "}
        <Link
          href="/services/plumbing/pipe-bursting"
          className="text-red-400 hover:text-red-300 underline"
        >
          pipe bursting
        </Link>{" "}
        works through two compact access pits instead of a trench. Some
        situations genuinely do need conventional excavation — a belly needs its
        grade reset, which no trenchless method can do. The inspection tells us
        which applies, and the plan is in your estimate before anything opens.
      </>
    ),
  },
  {
    question: "Is hydro jetting a repair?",
    answer:
      "No — it is a cleaning, and an effective one. High-pressure water scours grease, scale, and root mass off the full pipe diameter, which snaking does not do. But it restores a pipe rather than fixing one, so it is the right answer when the line is structurally sound and the wrong answer when it is not. Jetting a pipe that is already cracked or badly corroded can worsen the damage. That is why a camera inspection comes first whenever the line's condition is unknown.",
  },
  {
    question: "How quickly can someone come out?",
    answer:
      "An actively backing-up main line is an emergency and we dispatch 24/7 for it, every day of the year. A diagnostic visit for a line that is draining but behaving oddly gets scheduled normally. Either way there is no trip fee and no obligation to proceed with whatever we find. Call (951) 246-4337 and we will tell you honestly which of the two your situation is.",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function SewerLineRepair() {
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
                      { label: "Sewer Line Repair" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Wrench className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Diagnose &amp; Repair
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Sewer Line Repair in Murrieta —{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Find the Cause
                </span>{" "}
                First
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                If the main line keeps backing up, clearing it again is not the
                answer. We work out why it keeps happening — then tell you
                honestly whether it needs a repair or a replacement.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Camera, text: "Camera Before a Quote" },
                  { icon: Shield, text: "30-Day Callback Guarantee" },
                  { icon: DollarSign, text: "Written Estimate First" },
                  { icon: Phone, text: "24/7 Emergency Dispatch" },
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
                    Book a Diagnostic Visit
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
                targetFileName="trenchless/sewer-line-repair-hero.webp"
                prompt={HERO_PROMPT}
                negativePrompt={HERO_NEGATIVE}
                referenceImageNote={HERO_REF}
                altText="Gardner Plumbing Co. technician diagnosing a repeat sewer backup at an exterior cleanout before recommending repair or replacement"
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
                  Main line backing up right now?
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

      {/* ── How We Investigate ── */}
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
                How We Investigate
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Steps Before Anyone{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Names a Price
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Repeated backups have a reason, and the reason determines the fix.
              Start with a{" "}
              <Link
                href="/services/plumbing/sewer-camera-inspection"
                className="text-red-400 hover:text-red-300 underline"
              >
                sewer camera inspection
              </Link>
              , or see the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless overview
              </Link>{" "}
              if a structural fix is already on the table.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 animate-slide-up">
            {investigation.map((step, index) => {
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

          {/* Repair vs Replace */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glassmorphism-dark rounded-3xl p-8 border border-green-500/20 shadow-luxury">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center">
                  <Wrench className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Points Toward a Repair
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {pointsToRepair.map((item, idx) => (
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
                  Points Toward a Replacement
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {pointsToReplace.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/services/plumbing/sewer-line-replacement">
                  <Button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-6 py-3 rounded-xl shadow-lg border border-red-400/20">
                    See Sewer Line Replacement
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Repair in {PROJECT_EXAMPLE.city}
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
            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury h-96 lg:h-full lg:min-h-[560px]">
                <Image
                  src="/gardnertech.webp"
                  alt="Gardner Plumbing Co. technician diagnosing a sewer line problem at a Riverside County home"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[center_30%] rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
              </div>
              <div className="absolute bottom-6 left-6 glassmorphism-dark rounded-2xl p-4 border border-white/20 shadow-luxury bg-black/60 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">30-Day</div>
                    <div className="text-gray-300 text-xs">
                      Callback Guarantee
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
                The Cheaper Correct Answer Is Still{" "}
                <span className="text-gradient bg-gradient-to-r from-green-400 to-blue-600 bg-clip-text text-transparent">
                  the Correct Answer
                </span>
              </h2>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed text-[16px]">
                A sewer lateral is the one part of a plumbing system a homeowner
                cannot see, which is why it attracts more overselling than any
                other repair. Gardner Plumbing Co. has worked on these lines
                across Riverside County for 30+ years under CSLB #1073177, with
                900+ five-star Google reviews. If the camera shows a repair, we
                quote a repair.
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
                  <Wrench className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  Book a Diagnostic Visit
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
              Sewer Line Repair{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Across Riverside County
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta and serve 20 cities across Riverside
              County and neighboring communities, with 24/7 emergency response
              for an actively backing-up main line.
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
              Sewer Line Repair{" "}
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
              Book a Diagnostic Visit
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Stop paying to clear the same line twice. We find out why it keeps
              happening, show you the footage, and quote the repair — or tell
              you plainly if it needs more than that.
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
                Book a Visit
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
