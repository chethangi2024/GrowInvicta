import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOW_WE_WORK_STEPS } from "@/lib/constants";
import BorderGlow from "@/components/ui/BorderGlow";

export default function MilestoneTimeline() {
  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 gsap-reveal-header">
          <span className="text-xs font-mono text-[var(--text-muted)] block mb-2">
            Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            How we execute. <br />
            From discovery to Day 10 handover
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            A static, transparent sprint methodology that replaces months of agency bureaucratic delay with structured milestone progression.
          </p>
        </div>

        {/* 4-Step Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger-container">
          {HOW_WE_WORK_STEPS.map((step) => (
            <BorderGlow
              key={step.step}
              className="p-6 flex flex-col justify-between gsap-stagger-item"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-[var(--border)]">
                  <span className="font-mono text-2xl font-medium tabular-nums text-[var(--text-primary)] tracking-tight">
                    {step.step}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md border border-[var(--border)] text-[var(--text-secondary)]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border)]">
                <span className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                  Deliverable
                </span>
                <div className="text-xs font-mono text-[var(--text-primary)] leading-relaxed">
                  {step.deliverable}
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>

        {/* Footer CTA */}
        <BorderGlow
          className="mt-6 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          backgroundColor="#111318"
        >
          <div className="max-w-xl">
            <h4 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
              Want to see how your project timeline looks?
            </h4>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Book a 30-minute discovery session. We outline deliverables, staging targets, and pricing upfront.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-primary whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Schedule discovery call</span>
            <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
          </Link>
        </BorderGlow>
      </div>
    </section>
  );
}
