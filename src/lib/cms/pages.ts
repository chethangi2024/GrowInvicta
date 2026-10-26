import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export async function getCmsPublishedPages() {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('pages')
    .select('id, title, slug, content, meta_title, meta_description, published_at, sort_order')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('status', 'published')
    .order('sort_order', { ascending: true })
  if (error) {
    console.error('[CMS] getCmsPublishedPages error:', error.message)
    return []
  }
  return data || []
}

export async function getCmsPageBySlug(slug: string) {
  const supabase = getSupabaseServerClient()
  if (!supabase) return null
  const { data, error } = await supabase
    .from('pages')
    .select('id, title, slug, content, meta_title, meta_description, published_at')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  if (error) {
    console.error('[CMS] getCmsPageBySlug error:', error.message)
    return null
  }
  return data
}
