import React from 'react';
import type { Metadata } from 'next';
import { getCmsTestimonials } from '@/lib/cms/testimonials';
import { PortfolioClient } from '@/components/portfolio/PortfolioClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Client Portfolio & Case Studies | Grow Invicta',
  description: 'Explore our verified production web platforms, custom web applications, e-commerce storefronts, and brand systems delivered across India and worldwide.',
  alternates: {
    canonical: 'https://growinvicta.com/portfolio/',
  },
};

export default async function PortfolioPage() {
  const testimonials = await getCmsTestimonials();
  return <PortfolioClient testimonials={testimonials} />;
}
