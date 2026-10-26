import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'
import type { ClientTestimonial } from '../constants'

export interface CmsTestimonialRow {
  id: string
  website_id: string
  client_name: string
  designation: string | null
  company: string | null
  content: string
  avatar_media_id: string | null
  rating: number | null
  status: 'draft' | 'published'
  sort_order: number
  created_at: string
  updated_at: string
  media?: {
    public_url: string
    alt_text: string | null
  } | null
}

export function mapCmsTestimonialToUI(row: CmsTestimonialRow): ClientTestimonial {
  return {
    company: row.company || row.client_name,
    clientName: row.client_name,
    role: row.designation || undefined,
    location: 'Bengaluru, India',
    quote: row.content,
    projectService: 'Verified Production Platform',
    source: 'Verified Client',
    rating: row.rating ? row.rating + '.0' : undefined,
  }
}

export async function getCmsTestimonials(): Promise<ClientTestimonial[]> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []

  const { data, error } = await supabase
    .from('testimonials')
    .select('id, client_name, designation, company, content, rating, avatar_media_id, sort_order, status, media:avatar_media_id(public_url, alt_text)')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('status', 'published')
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('[CMS] getCmsTestimonials error:', error.message)
    return []
  }

  const rows = (data || []) as unknown as CmsTestimonialRow[]
  return rows.map(mapCmsTestimonialToUI)
}
