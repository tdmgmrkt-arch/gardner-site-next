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
import { TrenchlessRelatedReading } from "./TrenchlessRelatedReading";
import { cityReading } from "@/data/trenchlessReading";
import { TrenchlessServiceAreaGrid } from "./TrenchlessServiceAreaGrid";
import { approvedPricing } from "@/data/trenchlessCluster";
import type { TrenchlessCity } from "@/data/trenchlessCities";

/**
 * Shared template for the nine Phase 3 city landing pages.
 *
 * One component rather than nine near-identical files. The existing
 * *-drain-cleaning city pages were built as clones and have drifted apart
 * since; this avoids repeating that across a cluster that may grow further.
 *
 * Everything that varies between cities lives in data/trenchlessCities.ts.
 * If a page would differ only by its city name, the brief says to add coverage
 * to the service-area page instead of creating a URL — so each entry carries
 * genuine local framing (housing era, pipe material, a city-specific concern)
 * rather than a find-and-replace.
 *
 * Hero photography reuses the trenchless image set rather than generating nine
 * more, so these pages add no image-generation burden. See CITY_HERO_IMAGE.
 */

/**
 * Hero photo per city, drawn from the trenchless image set rather than the
 * generic crew photos these pages first shipped with. Those showed a van or a
 * technician arriving and depicted no trenchless work at all; these show the
 * cleanout, the access pit, the camera monitor and staged pipe.
 *
 * Six images across nine cities, so three repeat. That is a deliberate trade:
 * an on-topic photo that appears twice beats a unique one that is off-topic.
 * Each is matched to the city's content angle.
 */
const CITY_HERO_IMAGE: Record<string, string> = {
  // Diagnosis-led: newer tract housing where the finding is usually a belly
  // or a settled joint rather than material failure.
  "moreno-valley": "/trenchless/sewer-camera-inspection-hero.webp",
  perris: "/trenchless/sewer-line-repair-hero.webp",

  // Intact lawn / camera at the cleanout: cities where protecting mature
  // planting is the point.
  riverside: "/trenchless/trenchless-sewer-repair-hero.webp",
  "san-jacinto": "/trenchless/trenchless-sewer-repair-hero.webp",

  // Access-pit work: strong pipe bursting markets, older jointed clay.
  menifee: "/trenchless/pipe-bursting-hero.webp",
  corona: "/trenchless/pipe-bursting-hero.webp",

  // Homeowner consultation, driveway intact: markets where the decision is
  // which method rather than whether to act.
  temecula: "/trenchless/trenchless-sewer-replacement-hero.webp",
  "lake-elsinore": "/trenchless/trenchless-sewer-replacement-hero.webp",

  // Excavation with new pipe staged: oldest stock, where full replacement is
  // more often the honest answer.
  hemet: "/trenchless/sewer-line-replacement-hero.webp",
};

const FALLBACK_HERO = "/trenchless/trenchless-sewer-repair-hero.webp";

export function TrenchlessCityPage({ city }: { city: TrenchlessCity }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lastUpdated = "December 2026";
  const heroImage = CITY_HERO_IMAGE[city.slug] ?? FALLBACK_HERO;

  const methods = [
    {
      icon: Camera,
      title: "Camera Inspection First",
      description: `No method gets recommended for a ${city.name} property before the line is seen. The camera establishes the pipe material, the fault location, and whether the run still holds its grade.`,
      features: [
        "Fault Located to the Foot",
        "Pipe Material Confirmed",
        "Route and Depth Traced",
        "Footage Shown to You",
      ],
    },
    {
      icon: Wrench,
      title: "Pipe Bursting",
      description:
        "Where the lateral is beyond rehabilitation, a bursting head is pulled through it, fracturing the old pipe outward while drawing a new continuous HDPE pipe into the same path.",
      features: [
        "Replaces the Full Run",
        "Two Access Pits, Not a Trench",
        "Handles Clay and Cast Iron",
        "Can Upsize the Diameter",
      ],
    },
    {
      icon: Shield,
      title: "Trenchless Replacement",
      description:
        "Where the route and grade are sound, the work runs from compact access points at each end — leaving lawn, driveway, and mature planting above the run in place.",
      features: [
        "Surfaces Usually Intact",
        "Access Points Agreed First",
        "Restoration Scope in Writing",
        "Permit Coordination",
      ],
    },
    {
      icon: Droplets,
      title: "When Excavation Is Right",
      description:
        "A belly that has lost its fall, a severe offset, or a failure at the city main connection needs conventional excavation. We say so rather than selling a method that will not hold.",
      features: [
        "Honest Method Call",
        "Grade Correction Where Needed",
        "Spot Repair Where It Fits",
        "Alternatives Explained",
      ],
    },
  ];

  const benefits = [
    {
      icon: MapPin,
      title: `Dispatched to ${city.name}`,
      description: `We run out of Murrieta — ${city.dispatch}. Call to confirm scheduling and whether your address needs a city permit for sewer work.`,
    },
    {
      icon: DollarSign,
      title: "Written Estimate Before Work Begins",
      description:
        "The price on the written estimate is the price on the invoice. If conditions change once the ground is open, we stop and get your written approval.",
    },
    {
      icon: Shield,
      title: "Licensed, Bonded & Insured",
      description:
        "Sewer lateral work is licensed plumbing work. Gardner Plumbing Co. holds CSLB #1073177, fully bonded and insured.",
    },
    {
      icon: Award,
      title: "30+ Years in Riverside County",
      description:
        "Three decades on local sewer laterals and 1,400+ Google reviews behind every recommendation.",
    },
  ];

  const faqs = [
    {
      question: city.localConcern.question,
      answer: city.localConcern.answer,
    },
    {
      question: `What does trenchless sewer work cost in ${city.name}?`,
      answer: `Our published figures apply across the service area: a sewer camera inspection runs ${approvedPricing.cameraInspection}, trenchless repair using cured-in-place lining runs ${approvedPricing.trenchlessCippPerFoot}, and conventional sewer line replacement runs ${approvedPricing.traditionalReplacementPerFoot} — typically ${approvedPricing.traditionalReplacementProject} for a complete residential line. Pipe bursting is quoted per project rather than from a standard rate, because depth, access pit placement, surface restoration, and permits move the number more than footage alone does. Your own figure comes in writing after the camera inspection, and a scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.`,
    },
    {
      question: `Does trenchless really mean no digging in ${city.name}?`,
      answer:
        "No, and a contractor promising zero digging is overselling it. Trenchless confines the excavation to compact access pits — normally one near the house and one near the connection point — instead of a trench running the length of the lateral. On a typical residential run that is a few square feet of disturbed ground rather than the whole yard, which usually leaves driveways, patios, and mature landscaping untouched. But the pits are real excavation and they are part of every trenchless job.",
    },
    {
      question: "Do I need a permit for sewer work here?",
      answer: `In most Riverside County jurisdictions sewer lateral replacement is permitted work, and many cities require an inspection before the trench or pits are backfilled. Requirements differ between cities, so we confirm what applies at your ${city.name} address rather than generalising. We coordinate the permit and schedule the inspection where required, and the fee appears as a separate pass-through line on your quote rather than being folded into labour.`,
    },
    {
      question: "How soon can someone come out?",
      answer: `An actively backing-up main line is an emergency and we dispatch 24/7, every day of the year. A camera inspection or an estimate visit for a line that is draining but behaving oddly gets scheduled normally. ${city.name} is ${city.dispatch}, so same-day availability depends on current call volume — call (951) 246-4337 and we will tell you honestly what we can do.`,
    },
  ];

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
                      { label: city.name },
                    ]}
                  />
                </div>
              </nav>

              <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                  {city.name}, CA
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                Trenchless Sewer Repair &amp; Pipe Bursting in{" "}
                <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                  {city.name}
                </span>
              </h1>

              <p className="text-sm text-gray-500 mb-4">
                Last Updated: {lastUpdated}
              </p>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                {city.localContext}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Camera, text: "Camera Inspection First" },
                  { icon: Shield, text: "Licensed & Insured" },
                  { icon: DollarSign, text: "Written Estimate First" },
                  { icon: Phone, text: "No Trip Fee on Scheduled Visits" },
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
                    Request an Estimate
                  </span>
                </Button>
              </div>
            </div>

            <div className="relative group animate-slide-up">
              <div className="relative overflow-hidden rounded-3xl shadow-luxury hover:shadow-2xl transition-all duration-500">
                <Image
                  src={heroImage}
                  alt={`Gardner Plumbing Co. technician on a trenchless sewer repair call in ${city.name}, California`}
                  width={1000}
                  height={600}
                  priority
                  className="w-full h-[400px] lg:h-[500px] object-cover rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
                <div className="absolute bottom-6 left-6 glassmorphism-dark rounded-2xl p-4 border border-white/20 shadow-luxury bg-black/60 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">
                        Serving {city.name}
                      </div>
                      <div className="text-gray-300 text-xs">
                        Nootbaar Plumbing Inc. dba Gardner Plumbing Company · CSLB #1073177 · 30+ Years
                      </div>
                    </div>
                  </div>
                </div>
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
                  Sewage backing up in {city.name}?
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
                  24/7 emergency dispatch. After-hours fees may apply
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Local pipe context ── */}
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
          <div className="glassmorphism-dark rounded-3xl p-8 sm:p-12 border border-white/10 shadow-luxury mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div>
                <div className="inline-flex items-center gap-3 mb-4 px-5 py-2 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30">
                  <Clock className="h-4 w-4 text-blue-400" />
                  <span className="text-blue-400 font-semibold text-xs uppercase tracking-wider">
                    Housing Era
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed">{city.era}</p>
              </div>
              <div>
                <div className="inline-flex items-center gap-3 mb-4 px-5 py-2 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30">
                  <Droplets className="h-4 w-4 text-blue-400" />
                  <span className="text-blue-400 font-semibold text-xs uppercase tracking-wider">
                    Likely Pipe Material
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {city.likelyMaterials}
                </p>
              </div>
              <div>
                <div className="inline-flex items-center gap-3 mb-4 px-5 py-2 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30">
                  <MapPin className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 font-semibold text-xs uppercase tracking-wider">
                    Areas We Cover
                  </span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {city.areas.join(" · ")}
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-8 leading-relaxed">
              Housing era is a guide, not a diagnosis — it tells us what to
              expect before we arrive, not what is actually under your property.
              The{" "}
              <Link
                href="/services/plumbing/sewer-camera-inspection"
                className="text-red-400 hover:text-red-300 underline"
              >
                camera inspection
              </Link>{" "}
              settles it.
            </p>
          </div>

          <div className="text-center mb-14 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
              Trenchless Options for{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-red-600 bg-clip-text text-transparent">
                {city.name} Homes
              </span>
            </h2>
            <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
              Which route fits your line is decided by the camera inspection,
              not by preference. See the{" "}
              <Link
                href="/services/plumbing/trenchless-sewer-repair"
                className="text-red-400 hover:text-red-300 underline"
              >
                trenchless overview
              </Link>
              ,{" "}
              <Link
                href="/services/plumbing/pipe-bursting"
                className="text-red-400 hover:text-red-300 underline"
              >
                pipe bursting
              </Link>
              , or{" "}
              <Link
                href="/services/plumbing/sewer-line-replacement"
                className="text-red-400 hover:text-red-300 underline"
              >
                sewer line replacement
              </Link>{" "}
              for the full detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 animate-slide-up">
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
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-full border border-green-500/30 backdrop-blur-sm">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                Why {city.name} Homeowners Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Diagnosis First, Then a Method
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Sewer work is the part of plumbing where selling a method before
              diagnosing the problem is most tempting, because the homeowner
              cannot see the pipe. That is exactly why the camera goes in first
              and the footage gets shown to you.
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
            <a
              href={city.cityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-300 text-sm underline transition-colors"
            >
              City of {city.name} official website
            </a>
          </div>
        </div>
      </section>

      {/* ── Service Areas ── nearby cities with their own trenchless page */}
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
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-8 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
              <MapPin className="h-5 w-5 text-blue-400" />
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                Service Areas
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 drop-shadow-lg">
              We Also Cover These Nearby Cities
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We dispatch from Murrieta across 20 cities in Riverside County and
              neighboring communities. Cities marked below have their own
              trenchless page.
            </p>
          </div>

          <TrenchlessServiceAreaGrid currentCity={city.name} />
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
              {city.name} Trenchless{" "}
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

      <TrenchlessRelatedReading items={cityReading} />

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
              Book a {city.name} Sewer Inspection
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              A camera inspection ends the guessing. You see the footage, you
              get the findings, and you get a written estimate before any work
              begins. A scheduled visit has no trip fee. After-hours emergency dispatch fees may apply.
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
              Nootbaar Plumbing Inc. dba Gardner Plumbing Company · CSLB #1073177 · 30+ years · 1,400+ Google reviews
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
