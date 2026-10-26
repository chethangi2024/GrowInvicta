import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface CmsSocialLinks {
  instagram?: string
  linkedin?: string
  twitter?: string
  youtube?: string
  github?: string
  facebook?: string
  [key: string]: string | undefined
}

export interface CmsWebsiteSettingsRow {
  business_name: string | null
  tagline: string | null
  contact_email: string | null
  contact_phone: string | null
  contact_address: string | null
  social_links: CmsSocialLinks | null
}

export async function getCmsWebsiteSettings(): Promise<CmsWebsiteSettingsRow | null> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return null

  const { data, error } = await supabase
    .from('website_settings')
    .select('business_name, tagline, contact_email, contact_phone, contact_address, social_links')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .maybeSingle()

  if (error) {
    console.error('[CMS] getCmsWebsiteSettings error:', error.message)
    return null
  }

  return data as CmsWebsiteSettingsRow | null
}
