import React from "react";
import Link from "next/link";
import {
  Search,
  Zap,
  TrendingUp,
  Server,
  Video,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import BorderGlow from "@/components/ui/BorderGlow";

export default function GrowthTechnicalCapabilities() {
  const capabilities = [
    {
      icon: Search,
      badge: "AI Search & GEO",
      title: "Generative Engine Optimization",
      desc: "Structured JSON-LD schema graphs, entity authority, and semantic content architecture engineered for direct citation in ChatGPT, Perplexity AI, Claude, and Google AI Overviews.",
    },
    {
      icon: Zap,
      badge: "Core Web Vitals",
      title: "Sub-Second Performance",
      desc: "Next.js server-side rendering, static edge optimization, and 95+ PageSpeed scores to eliminate visitor bounce rates and maximize conversion rankings.",
    },
    {
      icon: TrendingUp,
      badge: "Conversion Architecture",
      title: "High-Converting Funnels",
      desc: "Bespoke interactive lead intake forms, friction-free payment checkouts, direct discovery booking, and automated webhook routing to your CRM.",
    },
    {
      icon: Server,
      badge: "$0 Markup Cloud",
      title: "Autonomous Infrastructure",
      desc: "Direct deployment to client-owned Vercel, AWS, or Cloudways environments with full Git repository transfer and zero agency hosting markups.",
    },
    {
      icon: Video,
      badge: "Short-Form Media",
      title: "High-Retention Video Editing",
      desc: "Kinetic typography, high-impact vertical 9:16 social shorts, and editable Canva master templates built for omnichannel audience acquisition.",
    },
    {
      icon: ShieldCheck,
      badge: "Security & SOPs",
      title: "Enterprise Hardening & Guides",
      desc: "Hardened security firewalls, automated database backups, and comprehensive step-by-step written documentation for autonomous team management.",
    },
  ];

  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 gsap-reveal-header">
          <span className="text-xs font-mono text-[#A78BFA] block mb-2">
            Growth &amp; technical capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-tight">
            Beyond website design. <br />
            Full-stack digital engineering &amp; growth
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            We architect every platform for maximum organic visibility, sub-second performance, high conversion rates, and autonomous client operation.
          </p>
        </div>

        {/* 6 Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-container">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <BorderGlow
                key={idx}
                className="p-6 flex flex-col justify-between gsap-stagger-item hover:bg-[var(--card-bg-hover)]"
                backgroundColor="#111318"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-[#161922] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] shrink-0">
                      <Icon strokeWidth={1.5} className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 tracking-tight">
                    {cap.title}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[var(--border)] flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                  <span>Standard architecture</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                </div>
              </BorderGlow>
            );
          })}
        </div>

        {/* Footer Navigation Bar */}
        <div className="mt-6 p-6 neo-card-interactive flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-[var(--text-secondary)]">
            Explore detailed architectural specifications across our core solutions.
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/solutions"
              className="text-sm font-medium text-[var(--text-primary)] hover:text-[#C4B5FD] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>All solutions</span>
              <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/faq"
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Technical FAQs</span>
              <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
