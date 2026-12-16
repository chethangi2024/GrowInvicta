"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import { CLIENT_WEBSITES } from "@/lib/constants";
import { sortWebsitesByStatus } from "@/lib/website-status";

const DepthCarousel = dynamic(() => import("@/components/ui/DepthCarousel"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center text-[var(--text-muted)] font-mono text-xs">
      Loading visual gallery...
    </div>
  ),
});

export default function PortfolioShowcase() {
  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6 gsap-reveal-header">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-[#A78BFA] block mb-2">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Selected work that speaks for itself
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Explore our live production client platforms and web systems, built for high performance and delivered with 100% asset ownership.
            </p>
          </div>

          <Link
            href="/portfolio?tab=websites"
            className="btn-secondary self-start lg:self-auto shrink-0"
          >
            <span>View full portfolio</span>
            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
          </Link>
        </div>

        {/* Real Production Projects DepthCarousel 3D Presentation */}
        <div className="w-full my-4">
          <DepthCarousel
            items={sortWebsitesByStatus(CLIENT_WEBSITES)}
            depth={220}
            spread={90}
            tilt={22}
            tiltDirection="right"
            perspective={1400}
            visibleCards={4}
            falloff={0.2}
            blur={6}
            autoplay={true}
            autoplayDelay={3500}
            loop={true}
            tint="#15100b"
          />
        </div>

        {/* Footer CTA Banner */}
        <div className="mt-8 p-6 neo-card-interactive flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-[var(--text-secondary)]">
            View all {CLIENT_WEBSITES.length} production client websites, 26+ client brands &amp; creative assets.
          </div>
          <Link href="/portfolio" className="btn-primary shrink-0">
            <span>Explore entire portfolio</span>
            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
