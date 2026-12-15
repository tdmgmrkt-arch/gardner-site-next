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
import {
  serviceAreas,
  cityLinks,
  approvedPricing,
} from "@/data/trenchlessCluster";

/**
 * Sewer pipe lining (CIPP).
 *
 * The one Phase 6 page that is not blocked: lining is confirmed self-performed
 * (Kenneth, 2026-12-15) and /transparent-pricing already publishes a rate for
 * it, so this page elaborates a claim the site already makes rather than
 * introducing a new one.
 *
 * SCOPE DISCIPLINE — this page must not re-fight ground already held:
 *   /services/plumbing/pipe-bursting  owns the replacement method
 *   /blog/trenchless-sewer-repair-lining-vs-bursting  owns the head-to-head
 * So this page owns lining on its own terms: how the liner is formed, the four
 * conditions a host pipe must meet to accept one, and the published per-foot
 * price. The comparison is linked, not repeated.
 */

/** Verified job — see seo/trenchless-cluster-architecture.md §8. */
const PROJECT_EXAMPLE: {
  city: string;
  finding: string;
  method: string;
  restoration: string;
} | null = null;

const howItWorks = [
  {
    icon: Camera,
    title: "1. Inspect and Qualify the Host Pipe",
    description:
      "Lining depends entirely on the condition of the pipe it is formed inside. The camera establishes whether the lateral is continuous, holds its shape, and keeps its grade — three things that decide whether a liner can be installed at all.",
    features: [
      "Shape and Continuity Checked",
      "Grade Assessed for Bellies",
      "Material and Diameter Confirmed",
      "Suitability Ruled In or Out",
    ],
  },
  {
    icon: Droplets,
    title: "2. Clean the Line Thoroughly",
    description:
      "A liner bonds to the inside of the host pipe, so anything left on the wall becomes a defect under the new surface. Roots, scale, and grease are removed first — usually by hydro jetting — and the line is re-cameraed before anything is inserted.",
    features: [
      "Roots and Scale Removed",
      "Full Diameter Restored",
      "Re-Inspected After Cleaning",
      "Surface Prepared for Bond",
    ],
  },
  {
    icon: Wrench,
    title: "3. Insert and Cure the Liner",
    description:
      "A flexible tube saturated with resin is drawn or inverted into the cleaned pipe and inflated so it presses against the interior wall. It is then cured in place — ambient, hot water, steam, or UV depending on the system — until the resin hardens.",
    features: [
      "Pressed to the Pipe Wall",
      "Cured in Position",
      "Forms a Jointless Surface",
      "Follows the Existing Path",
    ],
  },
  {
    icon: Shield,
    title: "4. Reinstate and Verify",
    description:
      "Any branch connections covered by the liner are reopened, the ends are trimmed, and the finished line is cameraed again before the job is signed off. You see that final footage the same way you saw the first.",
    features: [
      "Branch Connections Reopened",
      "Final Camera Verification",
      "Footage Shown to You",
      "Access Points Restored",
    ],
  },
];

const qualifies = [
  "The pipe is continuous — cracked or root-intruded, but not collapsed",
  "It still holds its round shape rather than having deformed",
  "It keeps its grade, with no belly holding standing water",
  "No severe offset where sections have separated out of alignment",
  "Clay or cast iron in reasonable structural condition is a common fit",
  "Runs under driveways, patios, or mature planting you want left alone",
];

const doesNotQualify = [
  "A collapsed section — there is no correct shape left to form the liner against",
  "A belly, because the liner follows the existing path and preserves the sag permanently",
  "Orangeburg that has deformed, which cannot support a liner while it cures",
  "A severe offset that stops the liner from seating across the join",
  "A lateral already undersized for the house, since lining slightly reduces diameter",
];

const benefits = [
  {
    icon: DollarSign,
    title: "Published Per-Foot Pricing",
    description: `Trenchless sewer line repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. That figure is on our pricing page, not produced at the kitchen table.`,
  },
  {
    icon: Droplets,
    title: "Removes the Joints Roots Used",
    description:
      "A cured liner is continuous along its length. On a clay lateral where roots entered at the joints, taking the joints out of the equation is the actual fix rather than a tidier cleanup.",
  },
  {
    icon: Shield,
    title: "We Say When It Will Not Work",
    description:
      "Lining is the method homeowners have usually heard of first, which makes it the easiest one to oversell. If the camera shows a belly or a collapse, we tell you it is not a candidate.",
  },
  {
    icon: Award,
    title: "Licensed, Bonded & Insured",
    description:
      "Sewer lateral work is licensed plumbing work under CSLB #1073177, with permit coordination where your city requires it.",
  },
];

const faqs = [
  {
    question: "What is cured-in-place pipe lining?",
    answer:
      "It is a trenchless rehabilitation method that forms a new pipe inside the existing one. A flexible tube saturated with resin is drawn or inverted into the cleaned host pipe, inflated so it presses against the interior wall, and cured in place until the resin hardens. The result is a continuous, jointless structural surface shaped to the original pipe. Nothing is excavated along the run — the work is done through existing access points, which is why a lateral under a driveway or mature planting can often be rehabilitated without disturbing the surface.",
  },
  {
    question: "What does sewer pipe lining cost?",
    answer: `Trenchless sewer line repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}. For comparison, conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot}, typically ${approvedPricing.traditionalReplacementProject} for a complete residential line, and a sewer camera inspection runs ${approvedPricing.cameraInspection}. The band is wide because depth, access, diameter, and how much cleaning the host pipe needs first all move the figure. Your own number comes in writing after the inspection, with no trip fee for the visit.`,
  },
  {
    question: "Will lining work on my line?",
    answer:
      "It depends on four things, all established by the camera. The pipe has to be continuous rather than collapsed, because a liner needs the host to act as its mould. It has to still hold its round shape. It has to keep its grade, since a liner installed through a belly preserves the sag permanently and the drainage problem returns. And there must be no severe offset preventing the liner from seating. A cracked, root-intruded clay lateral that still runs true is a common candidate. A deformed Orangeburg pipe or a collapsed section is not.",
  },
  {
    question: "Does lining make the pipe smaller?",
    answer:
      "Slightly, yes — the liner adds thickness to the inside wall. On a typical residential lateral that reduction is immaterial, and flow often improves rather than worsens because the new surface is smooth where the old one was rough with scale and root scarring. It does matter if the line was already undersized for the house. In that situation pipe bursting is usually the better answer, because it can increase diameter rather than reduce it.",
  },
  {
    question: "How is lining different from pipe bursting?",
    answer: (
      <>
        Lining rehabilitates the existing pipe; bursting replaces it. That is
        the whole distinction, and it decides which applies. Lining needs a
        host pipe sound enough to form against, so it works where the pipe is
        damaged but intact.{" "}
        <Link
          href="/services/plumbing/pipe-bursting"
          className="text-red-400 hover:text-red-300 underline"
        >
          Pipe bursting
        </Link>{" "}
        destroys the old pipe on its way through, so it works where lining
        cannot — collapsed runs, failed materials, or where the diameter needs
        increasing. Our full head-to-head is in{" "}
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
  {
    question: "Do the branch connections get blocked by the liner?",
    answer:
      "They are covered during installation and reopened afterward. On a residential lateral there are usually few or none between the house and the connection point, but where a branch exists it is reinstated as part of the job and verified on the final camera run. If your property has an unusual arrangement of connections, that is identified during the inspection rather than discovered mid-cure.",
  },
];

export function SewerPipeLining() {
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
                      { label: "Sewer Pipe Lining" },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <Droplets className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  Cured-In-Place Pipe (CIPP)
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Sewer Pipe Lining in Murrieta — A New Pipe{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  Inside the Old One
                </span>
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                A resin liner cured against the inside of your existing lateral
                leaves a continuous, jointless pipe — no trench, and no joints
                for roots to find. It only works on a host pipe that qualifies,
                and the camera decides that.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Droplets, text: "Jointless Finished Surface" },
                  {
                    icon: DollarSign,
                    text: approvedPricing.trenchlessCippPerFoot,
                  },
                  { icon: Camera, text: "Camera Qualifies the Pipe" },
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
                    See If Your Line Qualifies
                  </span>
                </Button>
              </div>
            </div>

            <div className="relative group animate-slide-up">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury hover:shadow-2xl transition-all duration-500">
                <Image
                  src="/trenchless/sewer-line-repair-hero.webp"
                  alt="Gardner Plumbing Co. technician inspecting a sewer lateral at an exterior cleanout before quoting cured-in-place pipe lining"
                  width={1000}
                  height={600}
                  priority
                  className="w-full h-[400px] lg:h-[500px] object-cover rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
              </div>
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
                  Told your line can be lined?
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
                  Get the host pipe verified before you approve it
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
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <Wrench className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                How Lining Works
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Four Stages, No{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                Trench
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Lining is one of two trenchless routes. It rehabilitates the pipe
              you have;{" "}
              <Link
                href="/services/plumbing/pipe-bursting"
                className="text-red-400 hover:text-red-300 underline"
              >
                pipe bursting
              </Link>{" "}
              replaces it outright. See the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless overview
              </Link>{" "}
              for how the choice gets made.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 animate-slide-up">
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

          {PROJECT_EXAMPLE && (
            <div className="mt-8 glassmorphism-dark rounded-3xl p-8 border border-white/10 shadow-luxury">
              <h3 className="text-2xl font-bold text-white mb-4">
                A Recent Lining Job in {PROJECT_EXAMPLE.city}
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

      {/* ── Qualifies / Does Not ── */}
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
                Does Your Line Qualify?
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              The Host Pipe Decides
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A liner is formed against the inside of the pipe you already have,
              which means that pipe has to be in good enough shape to act as the
              mould. This is the honest limit of the method.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glassmorphism-dark rounded-3xl p-8 border border-green-500/20 shadow-luxury">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Typically a Candidate
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {qualifies.map((item, idx) => (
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
                  Lining Will Not Work
                </h3>
              </div>
              <div className="space-y-4 text-gray-300">
                {doesNotQualify.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/services/plumbing/pipe-bursting">
                  <Button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-6 py-3 rounded-xl shadow-lg border border-red-400/20">
                    See Pipe Bursting Instead
                  </Button>
                </Link>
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
              The Method Follows the Pipe
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              30+ years on Riverside County sewer laterals, CSLB #1073177, and
              900+ five-star Google reviews. Published pricing on{" "}
              <Link
                href="/transparent-pricing"
                className="text-red-400 hover:text-red-300 underline"
              >
                our pricing page
              </Link>
              .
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
                See If Your Line Qualifies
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
              Pipe Lining{" "}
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
              Pipe Lining{" "}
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
              Find Out If Your Line Can Be Lined
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              A camera inspection confirms whether the host pipe qualifies
              before anyone quotes a liner. You see the footage, and the
              estimate is written before any work begins.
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

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <LeadForm />
      </Modal>
    </div>
  );
}
