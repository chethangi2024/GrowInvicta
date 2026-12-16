import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCmsBlogBySlug, getCmsPublishedBlogs } from '@/lib/cms/blogs';
import BlogArticleView from '@/components/blog/BlogArticleView';

export const revalidate = 60;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const articles = await getCmsPublishedBlogs();
  return articles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getCmsBlogBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found | Grow Invicta' };
  }

  const canonicalUrl =
    article.canonicalUrl || ('https://growinvicta.com/' + article.slug + '/');

  const ogImages = article.featuredImage
    ? [
        {
          url: article.featuredImage.startsWith('http')
            ? article.featuredImage
            : ('https://growinvicta.com' + article.featuredImage),
          alt: article.featuredImageAlt || article.title,
        },
      ]
    : [];

  return {
    title: (article.seoTitle || article.title) + ' | Grow Invicta',
    description: article.metaDescription || article.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.metaDescription || article.excerpt,
      url: canonicalUrl,
      siteName: 'Grow Invicta',
      type: 'article',
      publishedTime: article.publishedAt || article.date,
      ...(ogImages.length > 0 ? { images: ogImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle || article.title,
      description: article.metaDescription || article.excerpt,
      ...(ogImages.length > 0 ? { images: [ogImages[0].url] } : {}),
    },
  };
}

export default async function BlogSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getCmsBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  return <BlogArticleView article={article} />;
}
