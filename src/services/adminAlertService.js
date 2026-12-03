import { createSequentialId } from '../utils/localStore'

/** Map SA hostel records to the Admin panel hostel id when possible. */
export function resolveAdminPortalHostelId(hostel) {
  if (!hostel) return ''
  if (hostel.adminPortalId) return hostel.adminPortalId
  const name = String(hostel.hostel || hostel.name || '').toLowerCase()
  if (name.includes('sunrise')) return 'hst-sunrise'
  return ''
}

export function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function validateAdminAlertForm(form) {
  const errors = {}
  if (!String(form.title || '').trim()) errors.title = 'Title is required'
  if (!form.category) errors.category = 'Category is required'
  if (!String(form.message || '').trim()) errors.message = 'Message is required'
  if (!form.targetAudience) errors.targetAudience = 'Audience is required'
  if (form.targetAudience === 'Specific Hostel' && !form.targetHostelId) {
    errors.targetHostelId = 'Select a hostel'
  }
  if (!form.priority) errors.priority = 'Priority is required'
  if (!form.publishDate) errors.publishDate = 'Publish date is required'
  if (!form.status) errors.status = 'Status is required'
  return errors
}

export function resolveAudienceLabel(item) {
  if (!item) return '—'
  if (item.targetAudience === 'Specific Hostel') {
    return item.targetHostelName || item.targetHostelId || 'Specific Hostel'
  }
  return item.targetAudience || '—'
}

export function getAdminAlertStats(list = []) {
  const items = Array.isArray(list) ? list : []
  return {
    total: items.length,
    published: items.filter((item) => item.status === 'Published').length,
    drafts: items.filter((item) => item.status === 'Draft').length,
    urgent: items.filter((item) => item.priority === 'Urgent').length,
  }
}

export function normalizeAdminAlertPayload(form, { existing = null, list = [], hostels = [] } = {}) {
  const now = new Date().toISOString()
  const hostel =
    form.targetAudience === 'Specific Hostel'
      ? hostels.find((h) => h.id === form.targetHostelId)
      : null

  const id = existing?.id || createSequentialId('SA-ALT', list)
  return {
    id,
    alertCode: existing?.alertCode || id,
    title: String(form.title || '').trim(),
    category: form.category,
    message: String(form.message || '').trim(),
    targetAudience: form.targetAudience,
    targetHostelId: hostel?.id || '',
    targetHostelName: hostel?.hostel || hostel?.name || '',
    targetAdminHostelId: hostel ? resolveAdminPortalHostelId(hostel) : '',
    priority: form.priority,
    publishDate: form.publishDate,
    status: form.status === 'Published' ? 'Published' : 'Draft',
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  }
}
