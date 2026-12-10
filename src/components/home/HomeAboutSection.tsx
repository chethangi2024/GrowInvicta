import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Zap, KeyRound } from "lucide-react";
import PrincipalProfileImage from "@/components/about/PrincipalProfileImage";

export default function HomeAboutSection() {
  const highlights = [
    {
      icon: Zap,
      title: "Direct engineering",
      desc: "Work directly with the engineer building your site—zero account managers or handoffs.",
    },
    {
      icon: ShieldCheck,
      title: "3–7 day staging",
      desc: "Review interactive, working web builds in days rather than waiting weeks for mockups.",
    },
    {
      icon: KeyRound,
      title: "100% ownership",
      desc: "Zero hosting markup, complete Git repos, and full root admin credentials transferred on Day 10.",
    },
  ];

  return (
    <section className="spatial-section py-20 lg:py-24 bg-[#07080A]/80 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Principal Profile Card */}
          <div className="lg:col-span-5 flex justify-center gsap-reveal-card">
            <PrincipalProfileImage />
          </div>

          {/* Right Column: About Details & Copy */}
          <div className="lg:col-span-7 space-y-6 gsap-reveal-header">
            <div>
              <span className="text-xs font-mono text-[#A78BFA] block mb-2">
                About Grow Invicta &amp; lead engineer
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.12]">
                Direct web engineering. Zero agency middlemen
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-normal">
              <p>
                I&apos;m <span className="text-[var(--text-primary)] font-medium">Chethan N</span>, an independent digital engineer and the founder of Grow Invicta based in Bengaluru, India. I engineer high-performance web systems, custom Next.js platforms, Elementor WordPress CMS, and high-converting growth funnels for founders, healthcare networks, and ambitious businesses worldwide.
              </p>
              <p>
                Grow Invicta was built to eliminate the traditional agency model of junior handoffs, bloated communication chains, slow turnaround times, and infrastructure lock-in. When you partner with Grow Invicta, you collaborate directly with the engineer building your platform from Day 1 to live deployment.
              </p>
            </div>

            {/* 3 Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#111318] border border-[var(--border)]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon strokeWidth={1.5} className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link href="/about" className="btn-primary">
                <span>Learn more about us</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                <span>Book a discovery call</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
