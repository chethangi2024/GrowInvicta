import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export async function getCmsMedia() {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []
  const { data, error } = await supabase
    .from('media')
    .select('id, file_name, storage_path, public_url, mime_type, file_size, alt_text')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
  if (error) {
    console.error('[CMS] getCmsMedia error:', error.message)
    return []
  }
  return data || []
}
