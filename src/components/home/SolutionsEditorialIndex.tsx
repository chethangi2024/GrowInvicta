import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SOLUTIONS } from "@/lib/constants";

export default function SolutionsEditorialIndex() {
  return (
    <section id="solutions" className="spatial-section py-20 lg:py-24 bg-[#07080A]/85 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6 gsap-reveal-header">
          <div className="max-w-2xl">
            <span className="text-xs font-mono text-[var(--text-muted)] block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Build. Launch. Grow.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Eight distinct capabilities spanning Next.js development, Elementor visual editing, Shopify e-commerce, custom web applications, GEO search optimization, video production, and branding.
            </p>
          </div>

          <Link
            href="/solutions"
            className="btn-secondary self-start lg:self-auto shrink-0"
          >
            <span>Full solutions index</span>
            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
          </Link>
        </div>

        {/* Editorial Service Index */}
        <div className="border-t border-[var(--border)] divide-y divide-white/[0.08] gsap-stagger-container">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.id}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-white/[0.02] transition-colors duration-150 group px-3 sm:px-4 rounded-lg gsap-stagger-item"
            >
              {/* Badge */}
              <div className="lg:col-span-2 flex items-center lg:items-start pt-0.5">
                <span className="badge-brand w-fit">
                  {sol.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="lg:col-span-4">
                <Link href={`/solutions/${sol.slug}`}>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)] group-hover:text-white transition-colors tracking-tight">
                    {sol.title}
                  </h3>
                </Link>
                <p className="text-xs font-mono text-[var(--text-muted)] mt-1.5">
                  {sol.subtitle}
                </p>
              </div>

              {/* Description & Deliverables */}
              <div className="lg:col-span-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                  {sol.shortDesc}
                </p>
                <div className="space-y-1.5 text-xs text-[var(--text-muted)] font-mono">
                  {sol.deliverables.slice(0, 2).map((d, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2">
                      <span className="shrink-0">&mdash;</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              <div className="lg:col-span-2 flex lg:justify-end items-center pt-1 lg:pt-0.5">
                <Link
                  href={`/solutions/${sol.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>View details</span>
                  <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
