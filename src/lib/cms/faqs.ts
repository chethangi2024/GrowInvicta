import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface CmsFaqRow {
  id: string
  website_id: string
  question: string
  answer: string
  category: string | null
  sort_order: number
  status: 'draft' | 'published'
  created_at: string
  updated_at: string
}

export interface FaqItem {
  q: string
  a: string
  category?: string
}

export interface FaqCategoryGroup {
  category: string
  items: FaqItem[]
}

export async function getCmsFaqs(): Promise<FaqItem[]> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []

  const { data, error } = await supabase
    .from('faqs')
    .select('id, question, answer, category, sort_order, status')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('status', 'published')
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('[CMS] getCmsFaqs error:', error.message)
    return []
  }

  const rows = (data || []) as CmsFaqRow[]
  return rows.map((r) => ({
    q: r.question,
    a: r.answer,
    category: r.category || 'General',
  }))
}

export async function getCmsCategorizedFaqs(): Promise<FaqCategoryGroup[]> {
  const faqs = await getCmsFaqs()
  if (faqs.length === 0) return []

  const groupsMap = new Map<string, FaqItem[]>()

  faqs.forEach((faq) => {
    const cat = faq.category || 'General'
    const list = groupsMap.get(cat) || []
    list.push(faq)
    groupsMap.set(cat, list)
  })

  const result: FaqCategoryGroup[] = []
  groupsMap.forEach((items, category) => {
    result.push({ category, items })
  })

  return result
}
