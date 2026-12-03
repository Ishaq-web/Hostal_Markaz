/** Shared with Admin panel (same-origin localStorage). */
export const ADMIN_ALERTS_STORAGE_KEY = 'hostel-markaz-super-admin-alerts'
export const ADMIN_ALERTS_EVENT = `${ADMIN_ALERTS_STORAGE_KEY}-updated`

export const ADMIN_ALERT_CATEGORIES = [
  'Subscription Notice',
  'Payment Notice',
  'Policy Update',
  'System Alert',
  'Important Notice',
  'General Alert',
]

export const ADMIN_ALERT_PRIORITIES = ['Normal', 'Important', 'Urgent']
export const ADMIN_ALERT_AUDIENCES = ['All Admins', 'Specific Hostel']
export const ADMIN_ALERT_STATUS_OPTIONS = ['Draft', 'Published']

export const EMPTY_ADMIN_ALERT_FORM = {
  title: '',
  category: 'General Alert',
  message: '',
  targetAudience: 'All Admins',
  targetHostelId: '',
  targetHostelName: '',
  targetAdminHostelId: '',
  priority: 'Normal',
  publishDate: '',
  status: 'Draft',
}

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export const SEED_ADMIN_ALERTS = [
  {
    id: 'sa-alert-001',
    alertCode: 'SA-ALT-001',
    title: 'Subscription renewal reminder',
    category: 'Subscription Notice',
    message:
      'Please review your hostel subscription status and renew before the billing cycle ends.',
    targetAudience: 'All Admins',
    targetHostelId: '',
    targetHostelName: '',
    targetAdminHostelId: '',
    priority: 'Important',
    publishDate: daysAgo(1),
    status: 'Published',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'sa-alert-002',
    alertCode: 'SA-ALT-002',
    title: 'Platform maintenance window',
    category: 'System Alert',
    message: 'Scheduled maintenance this Sunday 2 AM – 4 AM. Services may be briefly unavailable.',
    targetAudience: 'All Admins',
    targetHostelId: '',
    targetHostelName: '',
    targetAdminHostelId: '',
    priority: 'Normal',
    publishDate: daysAgo(5),
    status: 'Published',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
]
