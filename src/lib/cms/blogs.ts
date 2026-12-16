import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'
import { getPublishedArticles, getArticleBySlug, type BlogArticle } from '../constants'

export interface CmsBlogRow {
  id: string
  website_id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  featured_image_id: string | null
  author_name: string | null
  status: 'draft' | 'published'
  meta_title: string | null
  meta_description: string | null
  published_at: string | null
  created_at: string
  updated_at: string
  media?: {
    public_url: string
    alt_text: string | null
  } | null
}

function calculateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return minutes + ' min read'
}

function formatDate(isoDate: string | null): string {
  if (!isoDate) return ''
  try {
    const d = new Date(isoDate)
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  } catch {
    return ''
  }
}

export function mapCmsBlogToArticle(row: CmsBlogRow): BlogArticle {
  return {
    slug: row.slug,
    title: row.title,
    seoTitle: row.meta_title || row.title,
    metaDescription: row.meta_description || row.excerpt || undefined,
    canonicalUrl: 'https://growinvicta.com/' + row.slug + '/',
    primaryKeyword: row.title,
    category: 'Editorial',
    readTime: calculateReadTime(row.content || ''),
    date: formatDate(row.published_at),
    publishedAt: row.published_at || row.created_at,
    status: row.status,
    author: row.author_name || 'Grow Invicta',
    excerpt: row.excerpt || '',
    featuredImage: row.media?.public_url || undefined,
    featuredImageAlt: row.media?.alt_text || row.title,
    content: row.content || '',
  }
}

export async function getCmsPublishedBlogs(): Promise<BlogArticle[]> {
  const supabase = getSupabaseServerClient()
  if (!supabase) {
    console.warn('[CMS] Supabase server credentials not configured. Falling back to published articles in constants.')
    return getPublishedArticles()
  }

  const { data, error } = await supabase
    .from('blogs')
    .select('*, media:featured_image_id(public_url, alt_text)')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  if (error) {
    console.error('[CMS] Failed to fetch published blogs:', error.message)
    return getPublishedArticles()
  }

  if (!data || data.length === 0) {
    return getPublishedArticles()
  }

  return (data as CmsBlogRow[]).map(mapCmsBlogToArticle)
}

export async function getCmsBlogBySlug(slug: string): Promise<BlogArticle | null> {
  const supabase = getSupabaseServerClient()
  if (!supabase) {
    console.warn('[CMS] Supabase server credentials not configured. Falling back to constants for slug:', slug)
    return getArticleBySlug(slug) ?? null
  }

  const { data, error } = await supabase
    .from('blogs')
    .select('*, media:featured_image_id(public_url, alt_text)')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()

  if (error) {
    console.error('[CMS] Error fetching blog by slug:', error.message)
    return getArticleBySlug(slug) ?? null
  }

  if (!data) return getArticleBySlug(slug) ?? null
  return mapCmsBlogToArticle(data as CmsBlogRow)
}
