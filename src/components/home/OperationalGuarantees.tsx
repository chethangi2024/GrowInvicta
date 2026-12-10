import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OPERATIONAL_GUARANTEES } from "@/lib/constants";
import BorderGlow from "@/components/ui/BorderGlow";

export default function OperationalGuarantees() {
  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 gsap-reveal-header">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono text-[var(--text-muted)] block mb-2">
              Standards &amp; commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              Four standard operational guarantees
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[var(--border)] flex items-center">
            <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed max-w-2xl">
              We have eliminated traditional agency bureaucracy, hidden retainers, and prolonged delivery cycles. Every project we engineer adheres to four strict, non-negotiable operational commitments.
            </p>
          </div>
        </div>

        {/* Typographic 4-Point Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger-container">
          {OPERATIONAL_GUARANTEES.map((item) => (
            <BorderGlow
              key={item.number}
              className="p-6 flex flex-col justify-between gsap-stagger-item"
            >
              <div>
                <div className="font-mono text-3xl font-medium tabular-nums text-[var(--text-primary)] mb-6 tracking-tight">
                  {item.number}
                </div>

                <div className="text-xs font-mono text-[var(--text-muted)] mb-2">
                  {item.tagline}
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2.5 tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Standard inclusion</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              </div>
            </BorderGlow>
          ))}
        </div>

        {/* Milestone Target Summary */}
        <div className="mt-6 p-6 neo-card-interactive flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-[var(--text-secondary)]">
            <span className="text-[var(--text-primary)] font-medium font-mono">Target handover: Day 10</span>
            <span className="mx-2 text-white/20">&mdash;</span>
            Full Git repository, Super Admin credentials, $0 markup hosting &amp; written guides.
          </div>
          <Link
            href="/about"
            className="text-sm font-medium text-[var(--text-primary)] hover:text-[#C4B5FD] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Read our commitments</span>
            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
