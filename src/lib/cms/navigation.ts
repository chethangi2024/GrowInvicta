import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface CmsNavigationRow {
  id: string
  parent_id: string | null
  label: string
  url: string
  target: '_self' | '_blank'
  sort_order: number
  is_visible: boolean
}

export interface FormattedNavItem {
  label: string
  href: string
  target?: '_self' | '_blank'
  isSolutions?: boolean
  children?: FormattedNavItem[]
}

export async function getCmsNavigation(): Promise<FormattedNavItem[]> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []

  const { data, error } = await supabase
    .from('navigation_items')
    .select('id, parent_id, label, url, target, sort_order, is_visible')
    .eq('website_id', GROWINVICTA_WEBSITE_ID)
    .eq('is_visible', true)
    .order('sort_order', { ascending: true })

  if (error) {
    console.error('[CMS] getCmsNavigation error:', error.message)
    return []
  }

  const rows: CmsNavigationRow[] = data || []
  if (rows.length === 0) return []

  // Separate top-level items from children
  const topLevel = rows.filter((item) => !item.parent_id)
  const childrenByParent = new Map<string, CmsNavigationRow[]>()

  rows.forEach((item) => {
    if (item.parent_id) {
      const group = childrenByParent.get(item.parent_id) || []
      group.push(item)
      childrenByParent.set(item.parent_id, group)
    }
  })

  return topLevel.map((parent) => {
    const children = (childrenByParent.get(parent.id) || []).map((c) => ({
      label: c.label,
      href: c.url,
      target: c.target,
    }))

    return {
      label: parent.label,
      href: parent.url,
      target: parent.target,
      isSolutions: parent.url === '/solutions' || parent.label.toLowerCase() === 'solutions',
      children: children.length > 0 ? children : undefined,
    }
  })
}
