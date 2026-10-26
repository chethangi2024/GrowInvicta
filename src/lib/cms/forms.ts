import 'server-only'
import { getSupabaseServerClient, GROWINVICTA_WEBSITE_ID } from '../supabase/server'

export interface FormFieldDefinition {
  id: string
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox'
  placeholder?: string
  required: boolean
  options?: string[]
}

export interface CmsForm {
  id: string
  website_id: string
  name: string
  form_schema: FormFieldDefinition[]
  submit_button_text: string
  success_message: string
  notification_email: string | null
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
}

export interface SubmitFormDataParams {
  formId?: string
  formName?: string
  submissionData: Record<string, unknown>
}

export interface SubmitFormResult {
  success: boolean
  submissionId?: string
  message?: string
  error?: string
}

/**
 * Retrieves active CMS forms for the GrowInvicta website.
 */
export async function getCmsForms(): Promise<CmsForm[]> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('forms')
      .select('*')
      .eq('website_id', GROWINVICTA_WEBSITE_ID)
      .eq('status', 'active')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[CMS] getCmsForms error:', error.message)
      return []
    }

    return (data as unknown as CmsForm[]) || []
  } catch (err: unknown) {
    console.error('[CMS] getCmsForms exception:', err instanceof Error ? err.message : err)
    return []
  }
}

/**
 * Resolves a specific active CMS form explicitly by exact ID or exact form name.
 * Strictly verifies tenant ownership (website_id = GROWINVICTA_WEBSITE_ID) and status = 'active'.
 * Does NOT fallback to arbitrary forms.
 */
export async function findCmsForm(identifier: { id?: string; name?: string }): Promise<CmsForm | null> {
  const supabase = getSupabaseServerClient()
  if (!supabase) return null

  try {
    let query = supabase
      .from('forms')
      .select('*')
      .eq('website_id', GROWINVICTA_WEBSITE_ID)
      .eq('status', 'active')

    if (identifier.id) {
      query = query.eq('id', identifier.id)
    } else if (identifier.name) {
      query = query.ilike('name', identifier.name)
    } else {
      return null
    }

    const { data, error } = await query.maybeSingle()

    if (error) {
      console.error('[CMS] findCmsForm error:', error.message)
      return null
    }

    return (data as unknown as CmsForm) || null
  } catch (err: unknown) {
    console.error('[CMS] findCmsForm exception:', err instanceof Error ? err.message : err)
    return null
  }
}

/**
 * Persists a form submission to public.form_submissions via the server-only Supabase client.
 * Strictly requires an explicit form identifier (formId or formName).
 * Rejects with a clear configuration error if the explicit form cannot be resolved.
 * Zero ambiguous fallback.
 */
export async function saveCmsFormSubmission({
  formId,
  formName,
  submissionData,
}: SubmitFormDataParams): Promise<SubmitFormResult> {
  const supabase = getSupabaseServerClient()
  if (!supabase) {
    return { success: false, error: 'Database service unavailable' }
  }

  try {
    if (!formId && !formName) {
      const err = 'Explicit form identifier (formId or formName) is required.'
      console.error(`[CMS Form Submissions Error]: ${err}`)
      return { success: false, error: err }
    }

    // Explicitly resolve target form
    const form = await findCmsForm({ id: formId, name: formName })
    if (!form) {
      const missingTarget = formId ? `ID "${formId}"` : `Name "${formName}"`
      const err = `CMS form with ${missingTarget} not found or inactive for website ${GROWINVICTA_WEBSITE_ID}`
      console.warn(`[CMS Form Submissions Configuration Alert]: ${err}`)
      return { success: false, error: err }
    }

    const { data, error } = await supabase
      .from('form_submissions')
      .insert({
        website_id: GROWINVICTA_WEBSITE_ID,
        form_id: form.id,
        submission_data: submissionData,
        status: 'unread',
        submitted_at: new Date().toISOString(),
      })
      .select('id')
      .single()

    if (error) {
      console.error('[CMS] saveCmsFormSubmission insert error:', error.message)
      return { success: false, error: error.message }
    }

    return {
      success: true,
      submissionId: data?.id,
      message: 'Submission successfully saved.',
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to record form submission'
    console.error('[CMS] saveCmsFormSubmission exception:', message)
    return { success: false, error: message }
  }
}
