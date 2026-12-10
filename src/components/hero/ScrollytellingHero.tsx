"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinematicChromeTitle from "./CinematicChromeTitle";
import CinematicUniverseBackdrop from "./CinematicUniverseBackdrop";

const SERVICES = [
  { name: "Website design" },
  { name: "SEO & AI search" },
  { name: "Business growth & social" },
  { name: "Video editing" },
  { name: "Creative & branding" },
];

function ScrollToExplore({
  className = "absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2",
  innerRef,
}: {
  className?: string;
  innerRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={innerRef}
      className={`flex flex-col items-center gap-2 z-30 pointer-events-auto select-none transition-opacity duration-300 ${className}`}
    >
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-xs font-mono text-[var(--text-muted)]">
          Scroll to explore
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </div>
  );
}

export default function ScrollytellingHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const universeRef = useRef<HTMLDivElement>(null);

  const phase0Ref = useRef<HTMLDivElement>(null);
  const phase1Ref = useRef<HTMLDivElement>(null);
  const phase2Ref = useRef<HTMLDivElement>(null);
  const phase3Ref = useRef<HTMLDivElement>(null);

  const capabilityRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);

  // Direct DOM Phase updates to avoid React re-renders during scroll
  const updatePhaseDOM = useCallback((progress: number) => {
    const p0 = phase0Ref.current;
    const p1 = phase1Ref.current;
    const p2 = phase2Ref.current;
    const p3 = phase3Ref.current;
    if (!p0 || !p1 || !p2 || !p3) return;

    let phase = 0;
    if (progress < 0.26) {
      phase = 0;
    } else if (progress < 0.54) {
      phase = 1;
    } else if (progress < 0.80) {
      phase = 2;
    } else {
      phase = 3;
    }

    const baseClass =
      "absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] items-center lg:items-start text-center lg:text-left";
    const activeClass = `${baseClass} opacity-100 translate-y-0 pointer-events-auto visible`;
    const exitUpClass = `${baseClass} opacity-0 -translate-y-6 pointer-events-none invisible`;
    const enterDownClass = `${baseClass} opacity-0 translate-y-6 pointer-events-none invisible`;

    // Phase 0: Brand Reveal & 5 Capabilities
    p0.className = phase === 0 ? activeClass : exitUpClass;

    // Phase 1: Core Value Proposition & CTAs
    if (phase === 1) {
      p1.className = activeClass;
    } else if (phase < 1) {
      p1.className = enterDownClass;
    } else {
      p1.className = exitUpClass;
    }

    // Phase 2: Built Around You & Asset Autonomy
    if (phase === 2) {
      p2.className = activeClass;
    } else if (phase < 2) {
      p2.className = enterDownClass;
    } else {
      p2.className = exitUpClass;
    }

    // Phase 3: Final Hero Transition & Sprint CTA
    p3.className = phase === 3 ? activeClass : (phase < 3 ? enterDownClass : exitUpClass);

    // Fade universe celestial elements as user scrolls toward the bottom of the hero
    if (universeRef.current) {
      universeRef.current.style.opacity = Math.max(0, 1 - progress * 1.5).toFixed(3);
    }

    // Fade out "Scroll to explore" cue after initial scroll
    if (scrollCueRef.current) {
      const cueOpacity = Math.max(0, 1 - progress * 4);
      scrollCueRef.current.style.opacity = cueOpacity.toFixed(2);
      scrollCueRef.current.style.pointerEvents = cueOpacity > 0.05 ? "auto" : "none";
    }
  }, []);

  // GSAP ScrollTrigger Integration for Hero Narrative Phases
  useEffect(() => {
    let isDisposed = false;
    let scrollTriggerInstance: any = null;

    Promise.all([
      import("gsap"),
      import("gsap/dist/ScrollTrigger"),
    ]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (isDisposed) return;
      gsap.registerPlugin(ScrollTrigger);

      scrollTriggerInstance = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          if (isDisposed) return;
          updatePhaseDOM(self.progress);
        },
      });

      // Hero content renders immediately with no opacity 0 delay
      if (scrollCueRef.current) {
        gsap.fromTo(
          scrollCueRef.current,
          { opacity: 0.7, y: 4 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        );
      }
    });

    return () => {
      isDisposed = true;
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
    };
  }, [updatePhaseDOM]);

  return (
    <section
      ref={containerRef}
      className="relative z-10 w-full min-h-[350vh] sm:min-h-[400vh] bg-transparent"
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center pointer-events-none">
        {/* Ambient Spatial Depth Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030407]/90 via-transparent to-[#030407]/60 z-10 pointer-events-none" />

        {/* Cinematic Universe Backdrop (Subtle Nebulae, Distant Moon & Exoplanet) */}
        <div ref={universeRef} className="absolute inset-0 pointer-events-none z-0">
          <CinematicUniverseBackdrop />
        </div>

        {/* ========================================================================= */}
        {/* ACT 01: BRAND REVEAL & FIVE CAPABILITIES (Screen 1 / Phase 0)             */}
        {/* ========================================================================= */}
        <div
          ref={phase0Ref}
          className="absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto items-center lg:items-start text-center lg:text-left opacity-100 translate-y-0 visible"
        >
          <div className="w-full max-w-xl lg:max-w-[50vw] xl:max-w-[48vw] flex flex-col items-center lg:items-start pt-12 sm:pt-0">
            {/* Cinematic Clean Wordmark - Bright, Solid, Crisp */}
            <div className="w-full py-1">
              <h1 className="text-[clamp(2.0rem,6.5vw,4.85rem)] font-bold font-poppins tracking-tight uppercase select-none leading-[0.96] max-w-full">
                <CinematicChromeTitle text="GROW INVICTA" />
              </h1>
            </div>

            {/* Crisp Strategic Narrative */}
            <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] font-normal max-w-lg leading-relaxed text-balance">
              High-converting Next.js websites, custom WordPress CMS &amp; digital growth systems engineered with express 3–7 day live staging and 100% full asset ownership.
            </p>

            {/* Five Capability Items */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 max-w-xl select-none">
              {SERVICES.map((srv, idx) => (
                <div
                  key={srv.name}
                  ref={(el) => {
                    capabilityRefs.current[idx] = el;
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0D0F12]/80 border border-[var(--border)] text-xs font-mono text-[var(--text-secondary)] cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]/80 shrink-0" />
                  <span>{srv.name}</span>
                </div>
              ))}
            </div>

            {/* Direct Action Buttons on Phase 0 */}
            <div className="mt-8 flex flex-row items-center justify-center lg:justify-start gap-3 w-auto">
              <Link href="/portfolio" className="btn-primary">
                <span>View portfolio</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
              <Link href="/contact?action=quote" className="btn-secondary">
                <span>Get a quote</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ACT 02: POSITIONING HEADLINE & CALL TO ACTIONS (Screen 2 / Phase 1)       */}
        {/* ========================================================================= */}
        <div
          ref={phase1Ref}
          className="absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] items-center lg:items-start text-center lg:text-left opacity-0 translate-y-6 pointer-events-none invisible"
        >
          <div className="w-full max-w-xl lg:max-w-[50vw] xl:max-w-[48vw] flex flex-col items-center lg:items-start">
            <span className="text-xs font-mono text-[#A78BFA] mb-3 block">
              Engineered for growth
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.1] text-balance">
              We build high-converting websites with digital growth solutions
            </h2>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <Link href="/portfolio" className="btn-primary w-full sm:w-auto">
                <span>View portfolio</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
              <Link href="/solutions" className="btn-secondary w-full sm:w-auto">
                <span>Explore solutions</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ACT 03: OWNERSHIP & SUPPORT (Screen 3 / Phase 2)                          */}
        {/* ========================================================================= */}
        <div
          ref={phase2Ref}
          className="absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] items-center lg:items-start text-center lg:text-left opacity-0 translate-y-6 pointer-events-none invisible"
        >
          <div className="w-full max-w-xl lg:max-w-[50vw] xl:max-w-[48vw] p-6 sm:p-8 bg-[#0B0D12]/92 backdrop-blur-md border border-[var(--border)] rounded-2xl">
            <span className="text-xs font-mono text-[#A78BFA] mb-2 block">
              Built around you
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight leading-[1.15]">
              Built for you. <br />
              Owned by you. <br />
              <span className="text-[#C4B5FD]">Supported by us.</span>
            </h3>
            <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              We build your digital presence without unnecessary lock-in. You retain ownership of your website and digital assets, while our subscription option keeps your website maintained, updated and backed up.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-lg bg-[#111318] border border-[var(--border)]">
                <div className="text-[var(--text-primary)] font-mono text-sm font-medium tabular-nums">100%</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">Client ownership</div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#111318] border border-[var(--border)]">
                <div className="text-[#4CC38A] font-mono text-sm font-medium">Ongoing</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">Maintenance &amp; updates</div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#111318] border border-[var(--border)]">
                <div className="text-[#A78BFA] font-mono text-sm font-medium">Your choice</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">Subscription or one-time</div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ACT 04: FINAL HERO CTA (Screen 4 / Phase 3)                               */}
        {/* ========================================================================= */}
        <div
          ref={phase3Ref}
          className="absolute inset-0 z-20 flex flex-col justify-center px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] items-center lg:items-start text-center lg:text-left opacity-0 translate-y-6 pointer-events-none invisible"
        >
          <div className="w-full max-w-xl lg:max-w-[50vw] xl:max-w-[48vw] p-6 sm:p-8 bg-[#0B0D12]/92 backdrop-blur-md border border-[var(--border)] rounded-2xl">
            <span className="text-xs font-mono text-[#A78BFA] mb-2 block">
              Ready when you are
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight leading-snug">
              From idea to execution. <br />
              <span className="text-[#C4B5FD]">Built to move your business forward.</span>
            </h3>
            <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              Websites, AI Search &amp; SEO, social growth, video editing and digital solutions &mdash; built around what your business actually needs.
            </p>
            <div className="mt-6 flex items-center justify-center lg:justify-start">
              <Link href="/contact?action=quote" className="btn-primary">
                <span>Get started</span>
                <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Persistent Hero UI Overlay */}
        <ScrollToExplore innerRef={scrollCueRef} />

        {/* Bottom Pinned Hairline Trust Bar */}
        <div className="absolute bottom-6 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8 pointer-events-none hidden md:block">
          <div className="max-w-7xl mx-auto flex items-center justify-between py-2.5 px-6 rounded-xl bg-[#0B0D12]/85 backdrop-blur-md border border-[var(--border)] text-xs text-[var(--text-secondary)] font-mono">
            <div>3–7 day express staging</div>
            <div className="text-white/15">/</div>
            <div>100% asset ownership</div>
            <div className="text-white/15">/</div>
            <div>Written documentation</div>
            <div className="text-white/15">/</div>
            <div>30 days post-launch QA</div>
          </div>
        </div>
      </div>
    </section>
  );
}
