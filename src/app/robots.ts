import { MetadataRoute } from 'next';
import { getCmsSeoSettings } from '@/lib/cms/seo';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getCmsSeoSettings();
  const isIndexed = seo?.robots_indexing ?? true;
  const baseUrl = (seo?.canonical_base_url || 'https://growinvicta.com').replace(/\/+$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: isIndexed ? '/' : '',
      disallow: isIndexed ? undefined : '/',
    },
    sitemap: baseUrl + '/sitemap.xml',
  };
}
