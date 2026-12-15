"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  serviceAreas,
  cityLinks,
  cityPageTargets,
} from "@/data/trenchlessCluster";

/**
 * Service-area grid for the trenchless cluster.
 *
 * Replaces the copy of this grid that was duplicated across all eight cluster
 * components, and fixes two things those copies got wrong:
 *
 *  1. The nine cities with their own trenchless landing page were ORPHANED —
 *     nothing on the site linked to them except the sitemap. Those tiles now
 *     link internally to the city page, so every cluster page feeds them.
 *
 *  2. Every tile previously linked OUT to the city's .gov site. Sending link
 *     equity off-site from a 20-tile grid on every page in the cluster is a
 *     poor trade. External city links are kept only where we have no page of
 *     our own to point at, and only as a small secondary line.
 *
 * `currentCity` suppresses a self-link on a city page.
 */

const CITY_SLUG: Record<string, string> = Object.fromEntries(
  cityPageTargets.map((c) => [
    c,
    `/services/plumbing/${c.toLowerCase().replace(/\s+/g, "-")}-trenchless-sewer-repair`,
  ]),
);

export function TrenchlessServiceAreaGrid({
  currentCity,
}: {
  currentCity?: string;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {serviceAreas.map((area) => {
        const internal = CITY_SLUG[area];
        const isCurrent = currentCity === area;
        const external = cityLinks[area];

        const inner = (
          <>
            <MapPin
              className={`h-6 w-6 mx-auto mb-2 ${
                internal && !isCurrent ? "text-red-400" : "text-blue-400"
              }`}
            />
            <span className="text-white font-medium">{area}</span>
            {internal && !isCurrent && (
              <span className="block text-[11px] text-red-400/80 mt-1">
                Trenchless page
              </span>
            )}
            {isCurrent && (
              <span className="block text-[11px] text-gray-500 mt-1">
                You are here
              </span>
            )}
          </>
        );

        // A city with its own page: link to it. This is the whole point.
        if (internal && !isCurrent) {
          return (
            <Link
              key={area}
              href={internal}
              className="glassmorphism-dark rounded-xl p-4 border border-white/10 text-center hover:border-red-500/40 transition-all duration-300 hover-lift block"
            >
              {inner}
            </Link>
          );
        }

        // The city whose page we are already on.
        if (isCurrent) {
          return (
            <div
              key={area}
              aria-current="page"
              className="glassmorphism-dark rounded-xl p-4 border border-red-500/30 text-center"
            >
              {inner}
            </div>
          );
        }

        // No page of our own — plain tile, with the official city site as a
        // small secondary link rather than the whole tile.
        return (
          <div
            key={area}
            className="glassmorphism-dark rounded-xl p-4 border border-white/10 text-center"
          >
            {inner}
            {external && (
              <a
                href={external}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={`Official website for ${area}`}
                className="block text-[11px] text-gray-500 hover:text-gray-300 mt-1 transition-colors"
              >
                City site
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
