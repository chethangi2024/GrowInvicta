import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BorderGlow from "@/components/ui/BorderGlow";

export default function DocumentationSection() {
  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Manifesto Text */}
          <div className="lg:col-span-6 gsap-reveal-header">
            <span className="text-xs font-mono text-[var(--text-muted)] block mb-2">
              Client empowerment
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
              No knowledge lock-in. <br />
              Written administration manuals
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              We reject the agency practice of creating artificial technical dependency. Every Grow Invicta build is accompanied by comprehensive, step-by-step written administration manuals and Standard Operating Procedures (SOPs).
            </p>

            <p className="mt-4 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-mono">
              Note: We deliver permanent written documentation — never ephemeral video calls that are forgotten in a week.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--border)] pt-6 gsap-stagger-container">
              <div className="p-4 neo-card-inset gsap-stagger-item">
                <div className="text-[var(--text-primary)] font-mono text-xs font-medium mb-1">01. Infrastructure</div>
                <div className="text-[var(--text-muted)] text-xs">Deployment &amp; DNS setup</div>
              </div>
              <div className="p-4 neo-card-inset gsap-stagger-item">
                <div className="text-[var(--text-primary)] font-mono text-xs font-medium mb-1">02. Content ops</div>
                <div className="text-[var(--text-muted)] text-xs">CMS &amp; front-end editing</div>
              </div>
              <div className="p-4 neo-card-inset gsap-stagger-item">
                <div className="text-[var(--text-primary)] font-mono text-xs font-medium mb-1">03. Source assets</div>
                <div className="text-[var(--text-muted)] text-xs">Git &amp; Canva master links</div>
              </div>
            </div>

            <div className="mt-8">
              <Link href="/about" className="btn-primary">
                <span>Experience our process</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Architectural Document Schema View */}
          <div className="lg:col-span-6 gsap-doc-reveal w-full min-w-0">
            <BorderGlow className="p-6 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border)] mb-5 font-mono text-xs">
                <span className="text-[var(--text-primary)] font-medium">Project handover</span>
                <span className="text-[var(--text-muted)] shrink-0">Standard delivery</span>
              </div>

              <div className="space-y-4 text-xs text-[var(--text-secondary)]">
                <div className="p-4 neo-card-inset min-w-0">
                  <div className="text-[var(--text-primary)] font-mono font-medium text-xs sm:text-sm mb-2 break-words">
                    01. Infrastructure &amp; deployment
                  </div>
                  <ul className="text-[var(--text-secondary)] text-xs leading-relaxed space-y-1.5 font-mono">
                    <li className="break-words">&mdash; GitHub Organization Repository Transfer</li>
                    <li className="break-words">&mdash; Vercel / Cloudways Direct Production DNS Records</li>
                    <li className="break-words">&mdash; Environment Variables &amp; API Key Secure Vault</li>
                  </ul>
                </div>

                <div className="p-4 neo-card-inset min-w-0">
                  <div className="text-[var(--text-primary)] font-mono font-medium text-xs sm:text-sm mb-2 break-words">
                    02. Content operations &amp; editing
                  </div>
                  <ul className="text-[var(--text-secondary)] text-xs leading-relaxed space-y-1.5 font-mono">
                    <li className="break-words">&mdash; Modifying typography tokens, headlines &amp; CTA buttons</li>
                    <li className="break-words">&mdash; Uploading &amp; indexing 4 pre-loaded authority SEO articles</li>
                    <li className="break-words">&mdash; Lead intake webhook endpoints &amp; form notifications</li>
                  </ul>
                </div>

                <div className="p-4 neo-card-inset min-w-0">
                  <div className="text-[var(--text-primary)] font-mono font-medium text-xs sm:text-sm mb-2 break-words">
                    03. Source code &amp; master assets
                  </div>
                  <ul className="text-[var(--text-secondary)] text-xs leading-relaxed space-y-1.5 font-mono">
                    <li className="break-words">&mdash; Live editable Canva master template links</li>
                    <li className="break-words">&mdash; 300 DPI CMYK print export presets with crop marks</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
                <span>Non-technical language</span>
                <span className="text-[var(--text-primary)] font-medium">100% client ownership</span>
              </div>
            </BorderGlow>
          </div>
        </div>
      </div>
    </section>
  );
}
