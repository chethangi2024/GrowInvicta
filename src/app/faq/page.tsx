import React from 'react';
import type { Metadata } from 'next';
import { getCmsCategorizedFaqs } from '@/lib/cms/faqs';
import { FaqPageClient } from '@/components/faq/FaqPageClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Delivery, Pricing & Ownership | Grow Invicta',
  description: 'Comprehensive answers regarding Grow Invicta delivery sprints (3-7 days), technology stacks (Next.js, Elementor, Shopify), pricing models, and 100% full asset and code handover.',
  alternates: {
    canonical: 'https://growinvicta.com/faq/',
  },
};

export default async function FaqPage() {
  const categorizedFaqs = await getCmsCategorizedFaqs();
  return <FaqPageClient categorizedFaqs={categorizedFaqs} />;
}
