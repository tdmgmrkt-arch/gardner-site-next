"use client";

import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import type { ReadingItem } from "@/data/trenchlessReading";

/**
 * "Further reading" block for the trenchless cluster.
 *
 * Exists to close a one-way link problem: the guides and articles all link to
 * their service page, but nothing linked back. With /blog rendered client-side
 * — no post links in the server HTML — that left every piece in the cluster
 * with zero inbound internal links.
 *
 * Rendered as real anchors in the page body, not inside an accordion, so the
 * links are crawlable rather than hidden behind an interaction.
 */
export function TrenchlessRelatedReading({
  items,
  heading = "Further Reading",
  intro,
}: {
  items: ReadingItem[];
  heading?: string;
  intro?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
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
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-blue-600/20 to-blue-500/20 rounded-full border border-blue-500/30 backdrop-blur-sm">
            <BookOpen className="h-5 w-5 text-blue-400" />
            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
              Guides &amp; Articles
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            {heading}
          </h2>
          {intro && (
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group glassmorphism-dark rounded-2xl p-6 border border-white/10 hover:border-blue-500/40 transition-all duration-300 hover-lift block"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-100 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {item.blurb}
                  </p>
                </div>
                <ArrowRight
                  className="h-5 w-5 text-blue-400 flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform duration-300"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
