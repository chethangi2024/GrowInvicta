import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface CmsSeoSettingsRow {
  meta_title: string | null
  meta_description: string | null
  robots_indexing: boolean
  robots_following: boolean
  canonical_base_url: string | null
  og_title: string | null
  og_description: string | null
  og_image_id: string | null
  twitter_card: string | null
  schema_markup: Record<string, unknown> | null
  media?: {
    public_url: string
    alt_text: string | null
  } | null
}

export async function getCmsSeoSettings(): Promise<CmsSeoSettingsRow | null> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('seo_settings')
    .select('meta_title, meta_description, robots_indexing, robots_following, canonical_base_url, og_title, og_description, og_image_id, twitter_card, schema_markup, media:og_image_id(public_url, alt_text)')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .maybeSingle()

  if (error) {
    console.error('[CMS] getCmsSeoSettings error:', error.message)
    return null
  }

  return data as CmsSeoSettingsRow | null
}
