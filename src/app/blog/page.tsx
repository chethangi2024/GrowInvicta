import React from 'react';
import type { Metadata } from 'next';
import { getCmsPublishedBlogs } from '@/lib/cms/blogs';
import { BlogHubClient } from '@/components/blog/BlogHubClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Strategic Insights & Publications | Grow Invicta',
  description: 'Honest breakdowns of Generative Engine Optimization, client asset ownership, visual editing workflows, and clinic video marketing.',
  alternates: {
    canonical: 'https://growinvicta.com/blog/',
  },
};

export default async function BlogHubPage() {
  const articles = await getCmsPublishedBlogs();
  return <BlogHubClient initialArticles={articles} />;
}
