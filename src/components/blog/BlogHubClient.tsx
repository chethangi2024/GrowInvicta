"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Loader2, AlertCircle } from "lucide-react";
import type { BlogArticle } from '@/lib/constants';

const BLUEPRINT_STORAGE_KEY = "gi_blueprint_unlocked";
const BLUEPRINT_EMAIL_KEY = "gi_blueprint_email";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BLUEPRINT_INSIGHTS = [
  {
    phase: "01 / REPOSITORY",
    title: "Git Repository Transfers",
    items: [
      "Transfer GitHub/GitLab repository ownership directly to your organization account.",
      "Audit commit history, branch protection rules, and remove agency-only deploy keys.",
      "Document all environment variables in .env.example with zero hardcoded secrets.",
    ],
  },
  {
    phase: "02 / INFRASTRUCTURE",
    title: "$0 Markup Hosting Configuration",
    items: [
      "Connect your own Vercel or Cloudflare billing account with zero agency markup.",
      "Verify registrar DNS records (A, CNAME, TXT/SPF/DKIM) and automated SSL certificates.",
      "Confirm production build pipelines and rollback access under your own credentials.",
    ],
  },
  {
    phase: "03 / BRAND ASSETS",
    title: "Canva & Design Master Links",
    items: [
      "Deliver editable Canva master template links with full team edit permissions.",
      "Package vector logos (SVG, PDF, PNG), typography licenses, and color tokens.",
      "Archive social media, brochure, and ad creative source files in a shared drive.",
    ],
  },
  {
    phase: "04 / GROWTH",
    title: "60-Day SEO & GEO Execution",
    items: [
      "Transfer Admin ownership of Google Search Console, GA4, and Google Business Profile.",
      "Submit XML sitemaps, validate structured JSON-LD schema, and monitor Core Web Vitals.",
      "Publish conversational Q&A clusters structured for AI search and citation visibility.",
    ],
  },
];

export function BlogHubClient({ initialArticles }: { initialArticles: BlogArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [guideEmail, setGuideEmail] = useState("");
  const [guideSubmitted, setGuideSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [guideError, setGuideError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const unlocked = sessionStorage.getItem(BLUEPRINT_STORAGE_KEY);
      const savedEmail = sessionStorage.getItem(BLUEPRINT_EMAIL_KEY);
      if (unlocked === "true") {
        setGuideSubmitted(true);
        if (savedEmail) {
          setGuideEmail(savedEmail);
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

    const categories = [
    { id: "all", label: "All Insights" },
    { id: "Web Design & Development", label: "Web Design & Dev" },
    { id: "SEO & AI Search", label: "SEO & AI Search" },
    { id: "Digital Marketing", label: "Digital Marketing" },
    { id: "Social Media & Growth", label: "Social Media & Growth" },
    { id: "Content & Video", label: "Content & Video" },
  ];

  const INITIAL_COUNT = 19;
  const BATCH_SIZE = 19;
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);

  const published = initialArticles;
  const filteredArticles =
    selectedCategory === "all"
      ? published
      : published.filter(
          (a) => a.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  const handleGuideSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = guideEmail.trim();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setGuideError("Please enter a valid email address.");
      return;
    }

    setGuideError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        setGuideError(data?.error || "Unable to unlock the blueprint. Please try again.");
        return;
      }

      const confirmedEmail = data.email || trimmedEmail;
      setGuideEmail(confirmedEmail);
      setGuideSubmitted(true);
      try {
        sessionStorage.setItem(BLUEPRINT_STORAGE_KEY, "true");
        sessionStorage.setItem(BLUEPRINT_EMAIL_KEY, confirmedEmail);
      } catch {
        // Ignore storage access errors
      }
    } catch {
      setGuideError("Network error while submitting. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setVisibleCount(INITIAL_COUNT);
  };

  // In "all" category, the 1st post is displayed in the Featured dominant banner
  // and the remaining 18 posts appear in the grid, making exactly 19 posts total initially.
  // In filtered categories, all posts appear in the grid.
  const isAllCategory = selectedCategory === "all";
  const featured = isAllCategory ? published[0] : undefined;
  
  const allGridArticles = isAllCategory
    ? filteredArticles.filter((a) => a.slug !== featured?.slug)
    : filteredArticles;

  const initialGridCount = isAllCategory ? INITIAL_COUNT - 1 : INITIAL_COUNT;
  const currentGridLimit = isAllCategory ? Math.max(0, visibleCount - 1) : visibleCount;
  
  const visibleGridArticles = allGridArticles.slice(0, currentGridLimit);
  const totalDisplayedCount = (featured ? 1 : 0) + visibleGridArticles.length;
  const hasMore = totalDisplayedCount < filteredArticles.length;

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + BATCH_SIZE);
  };

  return (
    <div className="pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 lg:pb-28 bg-[#07080A]/85 text-[var(--text-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 sm:mb-16 gsap-reveal-header">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] block mb-2">
            Editorial Publications
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            Strategic insights on search, ownership, and web execution.
          </h1>
          <p className="mt-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Honest breakdowns of Generative Engine Optimization, client asset ownership, visual editing workflows, and clinic video marketing.
          </p>
        </div>

        {/* Featured Dominant Article */}
        {featured && selectedCategory === "all" && (
          <div className="mb-16 gsap-reveal-card">
            <Link
              href={`/${featured.slug}`}
              className="border border-[var(--border)] bg-[#111318] rounded-xl block hover:border-[var(--border-hover)] transition-colors overflow-hidden"
            >
              {/* Featured Image */}
              {featured.featuredImage && (
                <div className="w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.featuredImage}
                    alt={featured.featuredImageAlt || featured.title}
                    className="w-full h-auto max-h-[400px] object-cover object-center"
                    loading="eager"
                  />
                </div>
              )}

              <div className="p-8 sm:p-14">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-4 font-mono text-xs text-[var(--text-muted)]">
                    <span className="text-[var(--text-primary)] border border-[var(--border)] px-2 py-0.5">
                      FEATURED PUBLICATION
                    </span>
                    <span>/</span>
                    <span className="uppercase text-[var(--text-secondary)]">{featured.category}</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-bold text-[var(--text-primary)] mb-4 tracking-tight leading-snug">
                    {featured.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-8 leading-relaxed">
                    {featured.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
                    <span>{featured.readTime}</span>
                    <span>&bull;</span>
                    <span>{featured.date}</span>
                    <span>&bull;</span>
                    <span>{featured.author}</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border)] flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--text-primary)] flex items-center gap-1 uppercase">
                    Read Complete Article <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[var(--text-muted)]">2026 Strategy Guide</span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 border-b border-[var(--border)]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-[#F3F4F6] text-[#090A0D]"
                  : "bg-[#111318] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-hover)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles List */}
        {visibleGridArticles.length > 0 ? (
          <div className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gsap-stagger-container">
              {visibleGridArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}`}
                  className="border border-[var(--border)] bg-[#111318] rounded-xl flex flex-col justify-between hover:border-[var(--border-hover)] transition-colors gsap-stagger-item overflow-hidden"
                >
                  {/* Card Featured Image */}
                  {art.featuredImage && (
                    <div className="w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={art.featuredImage}
                        alt={art.featuredImageAlt || art.title}
                        className="w-full h-48 object-cover object-center"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="p-8 flex flex-col flex-grow">
                    <div>
                      <div className="flex items-center justify-between mb-4 font-mono text-xs text-[var(--text-muted)]">
                        <span className="uppercase text-[var(--text-secondary)]">{art.category}</span>
                        <span>{art.readTime}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3 tracking-tight leading-snug">
                        {art.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)] mt-auto">
                      <span>{art.author}</span>
                      <span className="text-[var(--text-primary)] flex items-center gap-1 uppercase">
                        Read <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* VIEW MORE Button */}
            {hasMore && (
              <div className="mt-12 sm:mt-16 flex justify-center items-center">
                <button
                  type="button"
                  onClick={handleViewMore}
                  className="btn-secondary font-mono text-xs uppercase tracking-widest px-8 py-3.5 transition-all duration-200"
                  aria-label="View more published blog articles"
                >
                  <span>VIEW MORE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1 inline" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="py-12 mb-20 text-center border border-[var(--border)] bg-[var(--section-bg)] p-8">
            <p className="text-sm font-mono text-[var(--text-muted)]">
              {selectedCategory === "all"
                ? "No publications currently found."
                : `No publications currently found in "${selectedCategory}".`}
            </p>
            {selectedCategory !== "all" && (
              <button
                onClick={() => handleCategoryChange("all")}
                className="mt-4 px-4 py-2 text-xs font-mono border border-[var(--border)] text-[var(--text-primary)] hover:border-white transition-colors uppercase tracking-wider"
              >
                View All Insights
              </button>
            )}
          </div>
        )}

        {/* Written Digital Launch Guide Download */}
        <div className="p-8 sm:p-14 border border-[var(--border)] bg-[#080808] gsap-reveal-card">
          <div className={guideSubmitted ? "max-w-5xl" : "max-w-2xl"}>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] block mb-2">
              Free Written Resource
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3 tracking-tight">
              The Digital Agency Handover Blueprint
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-6 leading-relaxed max-w-2xl">
              A comprehensive written checklist covering Git repository transfers, $0 markup hosting configuration, Canva master links, and 60-day SEO execution.
            </p>

            {guideSubmitted ? (
              <div id="blueprint-insights" className="space-y-6">
                <div className="p-4 border border-emerald-500/40 bg-emerald-500/10 text-[var(--text-primary)] text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Handover blueprint unlocked{guideEmail ? ` for ${guideEmail}` : ""}. Full checklist below.
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BLUEPRINT_INSIGHTS.map((section) => (
                    <div
                      key={section.phase}
                      className="p-5 border border-[var(--border)] bg-[#111318] rounded-lg"
                    >
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#7C3AED] block mb-1">
                        {section.phase}
                      </span>
                      <h4 className="text-base font-bold text-[var(--text-primary)] mb-3">
                        {section.title}
                      </h4>
                      <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                        {section.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <form onSubmit={handleGuideSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={guideEmail}
                    onChange={(e) => {
                      setGuideEmail(e.target.value);
                      if (guideError) setGuideError(null);
                    }}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(guideError)}
                    placeholder="Enter your business email"
                    className="px-4 py-3 bg-[var(--section-bg)] border border-[var(--border)] text-[var(--text-primary)] text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#7C3AED] focus:shadow-[0_0_12px_rgba(124,58,237,0.2)] flex-grow transition-all disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary shrink-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Unlocking...</span>
                      </>
                    ) : (
                      "Download Free Blueprint"
                    )}
                  </button>
                </form>
                {guideError && (
                  <div
                    role="alert"
                    className="mt-3 p-3 border border-red-500/40 bg-red-500/10 text-red-300 text-xs font-mono flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{guideError}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
