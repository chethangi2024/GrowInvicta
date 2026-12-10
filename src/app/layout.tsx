import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import dynamic from "next/dynamic";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import ScrollSectionAnimator from "@/components/animations/ScrollSectionAnimator";
import { getCmsSeoSettings } from '@/lib/cms/seo';
import { getCmsThemeSettings, buildThemeCssVariables, sanitizeCustomCss } from '@/lib/cms/theme';

const GlobalEarthBackground = dynamic(
  () => import("@/components/background/GlobalEarthBackground"),
  { ssr: false }
);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [seo, theme] = await Promise.all([
    getCmsSeoSettings(),
    getCmsThemeSettings(),
  ]);

  const title = seo?.meta_title || 'Grow Invicta | Premium Digital Experiences Without Agency Lock-In';
  const description = seo?.meta_description || 'Fast-track digital agency based in Bengaluru. Custom Next.js websites, WordPress/Elementor, Shopify stores, custom web applications, AI Search, video editing, and creative branding with 100% full client asset, source code, and infrastructure ownership.';
  const canonicalUrl = seo?.canonical_base_url || 'https://growinvicta.com';

  const ogTitle = seo?.og_title || title;
  const ogDescription = seo?.og_description || description;
  const ogImage = seo?.media?.public_url;

  // Favicon handling: CMS favicon if available, otherwise existing static icons
  const faviconUrl = theme?.favicon_media?.public_url;
  const iconsConfig = faviconUrl
    ? {
        icon: [
          { url: faviconUrl },
          { url: '/GI-Favicon.webp', type: 'image/webp' },
          { url: '/favicon.ico' },
        ],
        apple: faviconUrl,
      }
    : {
        icon: [
          { url: '/GI-Favicon.webp', type: 'image/webp' },
          { url: '/favicon.ico' },
        ],
        apple: '/GI-Favicon.png',
      };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [
      'Grow Invicta',
      'Digital Agency Bengaluru',
      'Custom Web Development',
      'Next.js Agency',
      'WordPress Elementor Websites',
      'Shopify Storefronts',
      'AI Search SEO GEO',
      'Healthcare Video Editing',
      'Canva Brand Design',
      'Zero Agency Lock In',
    ],
    authors: [{ name: 'Grow Invicta' }],
    creator: 'Grow Invicta',
    publisher: 'Grow Invicta',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: 'Grow Invicta',
      locale: 'en_US',
      type: 'website',
      ...(ogImage ? { images: [{ url: ogImage, alt: seo?.media?.alt_text || ogTitle }] } : {}),
    },
    twitter: {
      card: (seo?.twitter_card as 'summary_large_image' | 'summary') || 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    robots: {
      index: seo?.robots_indexing ?? true,
      follow: seo?.robots_following ?? true,
    },
    icons: iconsConfig,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await getCmsThemeSettings();
  const themeCssVariables = buildThemeCssVariables(theme);
  const safeCustomCss = sanitizeCustomCss(theme?.custom_css);

  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable} dark font-sans`}>
      <head>
        {themeCssVariables && (
          <style id="cms-theme-variables">{themeCssVariables}</style>
        )}
        {safeCustomCss && (
          <style id="cms-custom-css">{safeCustomCss}</style>
        )}
      </head>
      <body className="bg-[#07080A] text-[#F5F5F5] antialiased selection:bg-[#7C3AED] selection:text-white min-h-screen flex flex-col">
        {/* Global Subtle 3D Earth Atmospheric Background */}
        <GlobalEarthBackground />

        {/* Global GSAP Section & Staggered Content Animator */}
        <ScrollSectionAnimator />

        {/* Navigation Layer */}
        <Navbar />

        {/* Main Content Area */}
        <main className="relative z-10 flex-grow pt-0">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
