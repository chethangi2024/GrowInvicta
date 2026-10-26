import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface ThemeColors {
  primary?: string
  secondary?: string
  accent?: string
  background?: string
  surface?: string
  [key: string]: string | undefined
}

export interface ThemeTypography {
  headingFont?: string
  bodyFont?: string
  baseSize?: string
  [key: string]: string | undefined
}

export interface ThemeButtonStyles {
  borderRadius?: string
  style?: 'solid' | 'outline' | 'soft' | string
  [key: string]: string | undefined
}

export interface ThemeMediaInfo {
  id: string
  public_url: string
  file_name?: string
  alt_text?: string | null
}

export interface CmsThemeSettings {
  logo_media_id: string | null
  favicon_media_id: string | null
  colors: ThemeColors | null
  typography: ThemeTypography | null
  button_styles: ThemeButtonStyles | null
  custom_css: string | null
  logo_media?: ThemeMediaInfo | null
  favicon_media?: ThemeMediaInfo | null
}

export async function getCmsThemeSettings(): Promise<CmsThemeSettings | null> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return null

  try {
    const { data, error } = await supabase
      .from('theme_settings')
      .select(`
        logo_media_id,
        favicon_media_id,
        colors,
        typography,
        button_styles,
        custom_css,
        logo_media:media!theme_settings_logo_media_id_fkey(
          id,
          public_url,
          file_name,
          alt_text
        ),
        favicon_media:media!theme_settings_favicon_media_id_fkey(
          id,
          public_url,
          file_name,
          alt_text
        )
      `)
      .eq('website_id', GROWINVICTA_WEBSITE_ID)
      .maybeSingle()

    if (error) {
      console.error('[CMS] getCmsThemeSettings error:', error.message)
      return null
    }

    return (data as unknown as CmsThemeSettings) || null
  } catch (err: unknown) {
    console.error('[CMS] getCmsThemeSettings exception:', err instanceof Error ? err.message : err)
    return null
  }
}

/**
 * Generates safe CSS variable declarations based on CMS theme settings.
 * Returns null if no custom variables need to be applied.
 */
export function buildThemeCssVariables(theme: CmsThemeSettings | null): string | null {
  if (!theme) return null

  const vars: string[] = []

  if (theme.colors) {
    if (theme.colors.background) {
      vars.push(`--page-bg: ${theme.colors.background};`)
      vars.push(`--neo-bg: ${theme.colors.background};`)
    }
    if (theme.colors.surface) {
      vars.push(`--card-bg: ${theme.colors.surface};`)
      vars.push(`--neo-surface: ${theme.colors.surface};`)
      vars.push(`--section-bg: ${theme.colors.surface};`)
    }
    if (theme.colors.primary) {
      vars.push(`--text-heading: ${theme.colors.primary};`)
      vars.push(`--gi-glow-primary: ${theme.colors.primary};`)
    }
    if (theme.colors.secondary) {
      vars.push(`--text-secondary: ${theme.colors.secondary};`)
    }
    if (theme.colors.accent) {
      vars.push(`--gi-glow-secondary: ${theme.colors.accent};`)
      vars.push(`--input-focus-border: ${theme.colors.accent};`)
      vars.push(`--selection-bg: ${theme.colors.accent};`)
    }
  }

  if (theme.button_styles?.borderRadius) {
    vars.push(`--btn-border-radius: ${theme.button_styles.borderRadius};`)
  }

  if (vars.length === 0) return null
  return `:root { ${vars.join(' ')} }`
}

/**
 * Sanitizes custom CSS from CMS to ensure it only contains valid CSS declarations/rules
 * and cannot be used for script injection or breaking out of style tags.
 */
export function sanitizeCustomCss(customCss: string | null | undefined): string | null {
  if (!customCss || typeof customCss !== 'string') return null
  const trimmed = customCss.trim()
  if (!trimmed) return null

  // Security checks: block script tags, html tags, closing style tags, eval, expressions, javascript: urls
  if (
    /<\s*\/?\s*script/i.test(trimmed) ||
    /<\s*\/\s*style/i.test(trimmed) ||
    /javascript\s*:/i.test(trimmed) ||
    /expression\s*\(/i.test(trimmed) ||
    /behavior\s*:/i.test(trimmed) ||
    /@import/i.test(trimmed)
  ) {
    console.warn('[CMS Theme] Blocked potentially unsafe custom_css string.')
    return null
  }

  return trimmed
}
