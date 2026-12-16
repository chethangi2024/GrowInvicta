"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollSectionAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let isDisposed = false;
    let rafId1 = 0;
    let rafId2 = 0;

    rafId1 = requestAnimationFrame(() => {
      rafId2 = requestAnimationFrame(() => {
        if (isDisposed) return;
        Promise.all([
          import("gsap"),
          import("gsap/dist/ScrollTrigger"),
        ])
          .then(([{ gsap }, { ScrollTrigger }]) => {
            if (isDisposed) return;
            gsap.registerPlugin(ScrollTrigger);

            const prefersReduced = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches;
            if (prefersReduced) return;

            ctx = gsap.context(() => {
              const sectionHeaders = document.querySelectorAll(".gsap-reveal-header");
              sectionHeaders.forEach((header) => {
                gsap.fromTo(
                  header,
                  { opacity: 0, y: 10 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                      trigger: header,
                      start: "top 92%",
                      once: true,
                    },
                  }
                );
              });

              const pathLines = document.querySelectorAll(
                ".gsap-path-line, .gsap-line-draw"
              );
              pathLines.forEach((line) => {
                gsap.fromTo(
                  line,
                  { scaleX: 0, transformOrigin: "left center" },
                  {
                    scaleX: 1,
                    duration: 0.45,
                    ease: "power2.out",
                    clearProps: "transform",
                    scrollTrigger: {
                      trigger: line,
                      start: "top 92%",
                      once: true,
                    },
                  }
                );
              });

              const staggerContainers = document.querySelectorAll(
                ".gsap-stagger-container"
              );
              staggerContainers.forEach((container) => {
                const items = container.querySelectorAll(".gsap-stagger-item");
                if (items.length > 0) {
                  gsap.fromTo(
                    items,
                    { opacity: 0, y: 10 },
                    {
                      opacity: 1,
                      y: 0,
                      duration: 0.38,
                      stagger: 0.045,
                      ease: "power2.out",
                      clearProps: "transform,opacity",
                      scrollTrigger: {
                        trigger: container,
                        start: "top 92%",
                        once: true,
                      },
                    }
                  );
                }
              });

              const cards = document.querySelectorAll(
                ".gsap-reveal-card, .gsap-doc-reveal"
              );
              cards.forEach((card) => {
                gsap.fromTo(
                  card,
                  { opacity: 0, y: 10 },
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                      trigger: card,
                      start: "top 92%",
                      once: true,
                    },
                  }
                );
              });
            });

            ScrollTrigger.refresh();
          })
          .catch((err) => {
            console.warn("GSAP ScrollSectionAnimator initialization fallback:", err);
          });
      });
    });

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId1);
      cancelAnimationFrame(rafId2);
      if (ctx) {
        ctx.revert();
      }
    };
  }, [pathname]);

  return null;
}
