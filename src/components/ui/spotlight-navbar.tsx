"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { SOLUTIONS, SEED_ARTICLES } from "@/lib/constants";
import AnimatedButton from "@/components/ui/animated-button";

export interface NavItem {
  label: string;
  href: string;
  isSolutions?: boolean;
}

export interface SpotlightNavbarProps {
  items?: NavItem[];
  className?: string;
  logoUrl?: string;
  logoAlt?: string;
}

export function SpotlightNavbar({
  items = [
    { label: "Solutions", href: "/solutions", isSolutions: true },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  className,
  logoUrl,
  logoAlt,
}: SpotlightNavbarProps) {
  const pathname = usePathname();

  const getActiveIndexFromPath = () => {
    if (!pathname || pathname === "/") return -1;
    if (pathname.startsWith("/solutions")) return 0;
    if (pathname.startsWith("/about") || pathname.startsWith("/company")) return 1;
    if (pathname.startsWith("/pricing")) return 2;
    if (pathname.startsWith("/portfolio")) return 3;
    if (
      pathname.startsWith("/blog") ||
      SEED_ARTICLES.some(
        (a) =>
          pathname === `/${a.slug}` ||
          pathname === `/${a.slug}/` ||
          pathname.startsWith(`/${a.slug}`)
      )
    ) {
      return 4;
    }
    if (pathname.startsWith("/contact")) return 5;
    return items.findIndex(
      (it) => it.href === pathname || (it.href !== "/" && pathname.startsWith(it.href))
    );
  };

  const [activeIndex, setActiveIndex] = useState(getActiveIndexFromPath());
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(getActiveIndexFromPath());
    setSolutionsOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const isScrolled = window.scrollY > 20;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none",
          scrolled
            ? "bg-[#07080A]/90 backdrop-blur-xl border-b border-[var(--border)] py-3"
            : "bg-gradient-to-b from-[#07080A]/80 to-transparent py-4",
          className
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center py-1 shrink-0 rounded-md"
            aria-label="Grow Invicta Home"
          >
            <div className="relative h-8 w-[144px] sm:h-9 sm:w-[172px] shrink-0">
              <Image
                src={logoUrl || "/brand/grow-invicta-logo-color.webp"}
                alt={logoAlt || "Grow Invicta"}
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "hidden lg:flex items-center h-10 px-1.5 rounded-xl border transition-[background-color,border-color] duration-200",
              scrolled
                ? "bg-[#111318]/90 border-[var(--border)]"
                : "bg-[#0D0F12]/80 backdrop-blur-md border-[var(--border)]"
            )}
          >
            <ul className="flex items-center h-full gap-0.5 text-sm font-medium">
              {items.map((item, idx) => {
                const isActive = activeIndex === idx;

                if (item.isSolutions) {
                  return (
                    <li
                      key={item.label}
                      className="relative h-full flex items-center"
                      onMouseEnter={() => setSolutionsOpen(true)}
                      onMouseLeave={() => setSolutionsOpen(false)}
                    >
                      <Link
                        href={item.href}
                        data-index={idx}
                        className={cn(
                          "px-3.5 py-1.5 rounded-lg transition-colors duration-150 flex items-center gap-1.5",
                          isActive
                            ? "bg-white/[0.08] text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          strokeWidth={1.5}
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-150",
                            solutionsOpen
                              ? "rotate-180 text-[var(--text-primary)]"
                              : "text-[var(--text-muted)]"
                          )}
                        />
                      </Link>

                      <AnimatePresence>
                        {solutionsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[520px] z-50"
                          >
                            <div className="bg-[#0D0F12] border border-[var(--border)] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] grid grid-cols-2 gap-1.5 rounded-2xl">
                              <div className="col-span-2 px-3 py-2 bg-[#111318] border border-[var(--border-subtle)] rounded-lg flex items-center justify-between mb-0.5">
                                <span className="text-xs font-mono text-[var(--text-muted)]">
                                  8 core capabilities
                                </span>
                                <Link
                                  href="/solutions"
                                  className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1 font-medium transition-colors"
                                >
                                  <span>View directory</span>
                                  <ArrowUpRight strokeWidth={1.5} className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                              {SOLUTIONS.map((sol) => (
                                <Link
                                  key={sol.id}
                                  href={`/solutions/${sol.slug}`}
                                  className="px-3 py-2.5 bg-[#111318] hover:bg-[#161922] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] transition-[background-color,border-color] duration-150 rounded-lg flex items-center justify-between group/item"
                                >
                                  <span className="text-xs font-medium text-[var(--text-primary)]">
                                    {sol.title}
                                  </span>
                                  <ArrowUpRight
                                    strokeWidth={1.5}
                                    className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover/item:opacity-100 group-hover/item:text-[var(--text-primary)] transition-opacity duration-150 shrink-0"
                                  />
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="relative h-full flex items-center">
                    <Link
                      href={item.href}
                      data-index={idx}
                      className={cn(
                        "px-3.5 py-1.5 rounded-lg transition-colors duration-150",
                        isActive
                          ? "bg-white/[0.08] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/faq"
              aria-label="Frequently Asked Questions"
              title="Frequently Asked Questions"
              className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[#111318]/80 hover:bg-[#161922] hover:border-[var(--border-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center transition-[background-color,border-color,color] duration-150"
            >
              <HelpCircle strokeWidth={1.5} className="w-4 h-4" />
            </Link>

            <AnimatedButton href="/contact?action=quote" variant="primary" size="sm">
              <span>Get a quote</span>
              <ArrowUpRight strokeWidth={1.5} className="w-3.5 h-3.5" />
            </AnimatedButton>
          </div>

          {/* Mobile Right Quick Triggers */}
          <div className="flex items-center lg:hidden gap-2 shrink-0">
            <Link
              href="/faq"
              aria-label="Frequently Asked Questions"
              className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[#111318]/80 text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center shrink-0 transition-colors"
            >
              <HelpCircle strokeWidth={1.5} className="w-4 h-4" />
            </Link>
            <AnimatedButton
              href="/contact?action=quote"
              variant="primary"
              size="sm"
              className="px-3 text-xs whitespace-nowrap shrink-0"
            >
              <span>Get a quote</span>
            </AnimatedButton>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[#111318]/80 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X strokeWidth={1.5} className="w-4 h-4" />
              ) : (
                <Menu strokeWidth={1.5} className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[64px] z-40 bg-[#07080A]/95 backdrop-blur-2xl border-b border-[var(--border)] p-6 lg:hidden shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4 max-w-md mx-auto">
              <span className="text-xs font-mono text-[var(--text-muted)] block">
                Navigation
              </span>

              <div className="flex flex-col gap-1">
                {items.map((item, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "text-base font-medium py-2 px-3 rounded-lg transition-colors",
                        isActive
                          ? "bg-white/[0.08] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <Link
                  href="/faq"
                  className="text-base font-medium text-[var(--text-secondary)] py-2 px-3 rounded-lg hover:text-[var(--text-primary)] hover:bg-white/[0.04] flex items-center justify-between transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Frequently Asked Questions</span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">FAQ</span>
                </Link>
              </div>

              <div className="h-px bg-[var(--border)] my-1" />

              <div className="flex flex-col gap-2.5">
                <Link
                  href="/contact?action=quote"
                  className="btn-primary w-full justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Get a quote</span>
                  <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
                </Link>
                <a
                  href="https://cal.com/iamchethandm/30mincallwithchethan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Book a call</span>
                  <ArrowUpRight strokeWidth={1.5} className="w-4 h-4" />
                </a>
                <a
                  href="mailto:mail@growinvicta.com"
                  className="text-center text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] py-1.5 font-mono transition-colors"
                >
                  mail@growinvicta.com
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default SpotlightNavbar;
