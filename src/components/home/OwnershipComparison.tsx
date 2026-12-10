import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import BorderGlow from "@/components/ui/BorderGlow";

export default function OwnershipComparison() {
  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 gsap-reveal-header">
          <span className="text-xs font-mono text-[#A78BFA] block mb-2">
            Transparent engagement models
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            Managed website care or full milestone handover
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Choose our preferred continuous website subscription for complete peace of mind, or opt for a one-time build milestone. You always retain direct ownership of your hosting and credentials.
          </p>
        </div>

        {/* Architectural 4-Node Blueprint */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <BorderGlow className="p-6">
            <div className="text-[#A78BFA] text-xs font-mono mb-2">01 / Assets</div>
            <div className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">100% client ownership</div>
            <div className="text-xs text-[var(--text-secondary)] leading-relaxed">Source code, repositories &amp; design assets always shared with you.</div>
          </BorderGlow>
          <BorderGlow className="p-6">
            <div className="text-[#A78BFA] text-xs font-mono mb-2">02 / Access</div>
            <div className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">Root &amp; super admin access</div>
            <div className="text-xs text-[var(--text-secondary)] leading-relaxed">Zero withheld credentials. Full administrative keys to your stack.</div>
          </BorderGlow>
          <BorderGlow className="p-6">
            <div className="text-[#A78BFA] text-xs font-mono mb-2">03 / Hosting</div>
            <div className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">Hosting is separate</div>
            <div className="text-xs text-[var(--text-secondary)] leading-relaxed">Deployed to your own provider account (AWS, Vercel, Hostinger).</div>
          </BorderGlow>
          <BorderGlow className="p-6">
            <div className="text-[#A78BFA] text-xs font-mono mb-2">04 / Care</div>
            <div className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">Continuous care</div>
            <div className="text-xs text-[var(--text-secondary)] leading-relaxed">Daily automated web backups &amp; ongoing website maintenance included.</div>
          </BorderGlow>
        </div>

        {/* Side-by-Side Comparison Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Column 1: Website Subscription (Preferred) */}
          <BorderGlow
            className="p-6 sm:p-8 flex flex-col justify-between border-[#7C3AED]/35"
            backgroundColor="#151821"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                <div>
                  <span className="text-xs font-mono text-[#A78BFA] block mb-1">
                    Preferred managed model
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
                    Website Subscription
                  </h3>
                </div>
                <div className="font-mono text-xs font-medium tabular-nums text-[#C4B5FD] border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-3 py-1.5 rounded-lg">
                  ₹8,000 / year renewal
                </div>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mb-7 leading-relaxed">
                We handle the entire website so you can focus on running your business. Includes continuous maintenance, updates, security patching, and daily backups.
              </p>

              <ul className="space-y-3.5 text-sm text-[var(--text-secondary)]">
                {[
                  "We handle everything (Design, build, launch & updates)",
                  "Continuous website maintenance & security updates included",
                  "Daily automated web backup & uptime monitoring",
                  "Everything shared with you (Full codebase & environment access)",
                  "Hosting is separate on your own direct provider account",
                  "3–7 days express staging delivery candidate",
                  "Predictable yearly renewal (₹8,000/yr INR or $249/yr USD)",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check strokeWidth={1.75} className="w-4 h-4 text-[#4CC38A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center justify-between gap-4 text-sm">
              <span className="text-xs font-mono text-[var(--text-muted)]">Complete peace of mind</span>
              <Link
                href="/pricing"
                className="text-[#C4B5FD] hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium shrink-0"
              >
                <span>View subscription plans</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
            </div>
          </BorderGlow>

          {/* Column 2: One-Time Build Option */}
          <BorderGlow
            className="p-6 sm:p-8 flex flex-col justify-between"
            backgroundColor="#111318"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border)]">
                <div>
                  <span className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                    Milestone sprint
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
                    One-Time Build
                  </h3>
                </div>
                <div className="font-mono text-xs text-[var(--text-secondary)] border border-[var(--border)] px-3 py-1.5 rounded-lg">
                  Single milestone
                </div>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mb-7 leading-relaxed">
                For organizations with internal web teams. We build and deploy the complete site, transfer all assets and documentation, and hand over full management.
              </p>

              <ul className="space-y-3.5 text-sm text-[var(--text-secondary)]">
                {[
                  "100% Full Source Code, Git Repos & Master Assets Handover",
                  "Delivered with comprehensive written documentation & manuals",
                  "Super Admin credentials & root environment transfer",
                  "3–7 days express staging delivery turnaround",
                  "Hosting set up on your own direct provider account",
                  "30 days post-launch QA warranty support included",
                  "You handle ongoing maintenance & updates after launch",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[var(--text-muted)] shrink-0">&mdash;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center justify-between gap-4 text-sm">
              <span className="text-xs font-mono text-[var(--text-muted)]">Full autonomy upon launch</span>
              <Link
                href="/pricing"
                className="text-[var(--text-primary)] hover:text-[#C4B5FD] transition-colors inline-flex items-center gap-1.5 font-medium shrink-0"
              >
                <span>View one-time rates</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
            </div>
          </BorderGlow>
        </div>
      </div>
    </section>
  );
}
