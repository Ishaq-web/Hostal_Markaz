import { formatHostelDate, parseHostelDate } from './hostelsData'
import { readCollection } from '../utils/localStore'
import { SUBSCRIPTIONS_STORAGE_KEY, initialSubscriptions } from './subscriptionsData'

export const PLANS_STORAGE_KEY = 'hostel-markaz-plans-v1'

export const DURATION_TYPES = [
  'Weekly',
  'Monthly',
  'Quarterly',
  'Half-Yearly',
  'Yearly',
  'Custom',
]

export const DURATION_UNITS = ['Days', 'Weeks', 'Months', 'Years']

export const PACKAGE_TYPES = ['Basic', 'Standard', 'Premium', 'Enterprise', 'Custom']

export const PACKAGE_STATUS_OPTIONS = ['Active', 'Inactive']

export const FEATURE_SUGGESTIONS = [
  'Student Management',
  'Room Management',
  'Payment Management',
  'Attendance Management',
  'Reports & Analytics',
  'Complaint Management',
  'Staff Management',
  'Priority Support',
]

export const DURATION_FILTERS = ['Duration', ...DURATION_TYPES]
export const STATUS_FILTERS = ['Status', ...PACKAGE_STATUS_OPTIONS]

export const PAGE_SIZE = 7

export const initialPackages = [
  {
    id: 'PKG-1001',
    name: 'Basic Package',
    description: 'Essential tools for small hostels getting started on Hostel Markaz.',
    code: 'BASIC-01',
    type: 'Basic',
    durationType: 'Monthly',
    durationValue: 1,
    durationUnit: 'Months',
    price: 2000,
    currency: 'PKR',
    discount: 0,
    finalPrice: 2000,
    maxStudents: 50,
    maxRooms: 20,
    features: ['Student Management', 'Room Management', 'Payment Management'],
    status: 'Active',
    startAvailability: '',
    endAvailability: '',
    createdAt: '2026-09-01T08:00:00.000Z',
    updatedAt: '2026-09-01T08:00:00.000Z',
  },
  {
    id: 'PKG-1002',
    name: 'Standard Package',
    description: 'Balanced features for growing hostels with day-to-day operations.',
    code: 'STD-01',
    type: 'Standard',
    durationType: 'Monthly',
    durationValue: 1,
    durationUnit: 'Months',
    price: 3500,
    currency: 'PKR',
    discount: 0,
    finalPrice: 3500,
    maxStudents: 120,
    maxRooms: 40,
    features: [
      'Student Management',
      'Room Management',
      'Payment Management',
      'Attendance Management',
      'Reports & Analytics',
    ],
    status: 'Active',
    startAvailability: '',
    endAvailability: '',
    createdAt: '2026-09-05T08:00:00.000Z',
    updatedAt: '2026-09-05T08:00:00.000Z',
  },
  {
    id: 'PKG-1003',
    name: 'Premium Package',
    description: 'Full suite with priority support for high-capacity hostels.',
    code: 'PREM-01',
    type: 'Premium',
    durationType: 'Monthly',
    durationValue: 1,
    durationUnit: 'Months',
    price: 5000,
    currency: 'PKR',
    discount: 5,
    finalPrice: 4750,
    maxStudents: 300,
    maxRooms: 100,
    features: [
      'Student Management',
      'Room Management',
      'Payment Management',
      'Attendance Management',
      'Reports & Analytics',
      'Complaint Management',
      'Staff Management',
      'Priority Support',
    ],
    status: 'Active',
    startAvailability: '',
    endAvailability: '',
    createdAt: '2026-09-10T08:00:00.000Z',
    updatedAt: '2026-09-10T08:00:00.000Z',
  },
]

export function formatCurrency(amount, currency = 'PKR') {
  const value = Number(amount)
  if (Number.isNaN(value)) return `${currency} 0`
  return `${currency} ${value.toLocaleString('en-PK')}`
}

export function parseAmount(value) {
  if (typeof value === 'number') return value
  const cleaned = String(value || '').replace(/[^\d.]/g, '')
  const num = Number(cleaned)
  return Number.isNaN(num) ? 0 : num
}

export function calculateFinalPrice(price, discount = 0) {
  const base = Math.max(0, Number(price) || 0)
  const disc = Math.min(100, Math.max(0, Number(discount) || 0))
  return Math.round(base - (base * disc) / 100)
}

export function generatePackageCode(name = '', existing = []) {
  const words = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  const prefix = (words.slice(0, 2).map((w) => w.slice(0, 3).toUpperCase()).join('-') || 'PKG')
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 12)

  let attempt = 1
  let code = `${prefix}-${String(attempt).padStart(2, '0')}`
  const codes = new Set(existing.map((row) => String(row.code || '').toUpperCase()))
  while (codes.has(code.toUpperCase())) {
    attempt += 1
    code = `${prefix}-${String(attempt).padStart(2, '0')}`
  }
  return code
}

export function formatDurationLabel(pkg = {}) {
  if (pkg.durationType === 'Custom') {
    const value = Number(pkg.durationValue) || 1
    const unit = pkg.durationUnit || 'Months'
    return `${value} ${value === 1 ? unit.replace(/s$/, '') : unit}`
  }
  return pkg.durationType || 'Monthly'
}

export function addDurationToDate(startInput, pkg = {}) {
  const start = startInput instanceof Date ? new Date(startInput) : new Date(startInput)
  if (Number.isNaN(start.getTime())) return null

  const next = new Date(start)
  const type = pkg.durationType || 'Monthly'

  if (type === 'Weekly') {
    next.setDate(next.getDate() + 7)
  } else if (type === 'Monthly') {
    next.setMonth(next.getMonth() + 1)
  } else if (type === 'Quarterly') {
    next.setMonth(next.getMonth() + 3)
  } else if (type === 'Half-Yearly') {
    next.setMonth(next.getMonth() + 6)
  } else if (type === 'Yearly') {
    next.setFullYear(next.getFullYear() + 1)
  } else if (type === 'Custom') {
    const value = Math.max(1, Number(pkg.durationValue) || 1)
    const unit = pkg.durationUnit || 'Months'
    if (unit === 'Days') next.setDate(next.getDate() + value)
    else if (unit === 'Weeks') next.setDate(next.getDate() + value * 7)
    else if (unit === 'Years') next.setFullYear(next.getFullYear() + value)
    else next.setMonth(next.getMonth() + value)
  } else {
    next.setMonth(next.getMonth() + 1)
  }

  return next
}

export function durationToMonths(pkg = {}) {
  const type = pkg.durationType || 'Monthly'
  if (type === 'Weekly') return 7 / 30
  if (type === 'Monthly') return 1
  if (type === 'Quarterly') return 3
  if (type === 'Half-Yearly') return 6
  if (type === 'Yearly') return 12
  if (type === 'Custom') {
    const value = Math.max(1, Number(pkg.durationValue) || 1)
    const unit = pkg.durationUnit || 'Months'
    if (unit === 'Days') return value / 30
    if (unit === 'Weeks') return (value * 7) / 30
    if (unit === 'Years') return value * 12
    return value
  }
  return 1
}

export function normalizePackage(input = {}, existing = []) {
  const status = PACKAGE_STATUS_OPTIONS.includes(input.status) ? input.status : 'Active'
  const durationType = DURATION_TYPES.includes(input.durationType) ? input.durationType : 'Monthly'
  const durationUnit = DURATION_UNITS.includes(input.durationUnit) ? input.durationUnit : 'Months'
  const price = Math.max(0, Number(input.price) || 0)
  const discount = Math.min(100, Math.max(0, Number(input.discount) || 0))
  const finalPrice =
    input.finalPrice != null && input.finalPrice !== ''
      ? Math.max(0, Number(input.finalPrice) || 0)
      : calculateFinalPrice(price, discount)

  const features = Array.isArray(input.features)
    ? input.features.map((f) => String(f).trim()).filter(Boolean)
    : String(input.features || '')
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean)

  const createdAt = input.createdAt || new Date().toISOString()

  return {
    id: input.id || '',
    name: String(input.name || '').trim(),
    description: String(input.description || '').trim(),
    code: String(input.code || generatePackageCode(input.name, existing)).trim().toUpperCase(),
    type: PACKAGE_TYPES.includes(input.type) ? input.type : input.type || 'Custom',
    durationType,
    durationValue: Math.max(1, Number(input.durationValue) || 1),
    durationUnit,
    price,
    currency: String(input.currency || 'PKR').trim() || 'PKR',
    discount,
    finalPrice,
    maxStudents:
      input.maxStudents === '' || input.maxStudents == null
        ? ''
        : Math.max(0, Number(input.maxStudents) || 0),
    maxRooms:
      input.maxRooms === '' || input.maxRooms == null
        ? ''
        : Math.max(0, Number(input.maxRooms) || 0),
    features,
    status,
    startAvailability: input.startAvailability || '',
    endAvailability: input.endAvailability || '',
    createdAt,
    updatedAt: input.updatedAt || new Date().toISOString(),
  }
}

function formatChange(current, previous) {
  if (!previous) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - previous) / previous) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

function formatCount(value) {
  return value < 10 ? String(value).padStart(2, '0') : String(value)
}

export function getSubscriptionsForPackage(pkg, subscriptions = []) {
  if (!pkg) return []
  return subscriptions.filter(
    (sub) =>
      (pkg.id && sub.packageId === pkg.id) ||
      String(sub.plan || '').toLowerCase() === String(pkg.name || '').toLowerCase() ||
      String(sub.plan || '').toLowerCase() === String(pkg.type || '').toLowerCase(),
  )
}

export function getActiveAssignedCount(pkg, subscriptions = []) {
  return getSubscriptionsForPackage(pkg, subscriptions).filter((sub) =>
    ['Active', 'Pending', 'Expiring'].includes(sub.status),
  ).length
}

export function computePackageStats(packages = [], subscriptions = null) {
  const subs =
    subscriptions ?? readCollection(SUBSCRIPTIONS_STORAGE_KEY, initialSubscriptions)

  const total = packages.length
  const active = packages.filter((row) => row.status === 'Active').length
  const inactive = packages.filter((row) => row.status === 'Inactive').length

  const assignedHostelIds = new Set()
  packages.forEach((pkg) => {
    getSubscriptionsForPackage(pkg, subs)
      .filter((sub) => ['Active', 'Pending', 'Expiring'].includes(sub.status))
      .forEach((sub) => {
        assignedHostelIds.add(sub.hostelId || sub.hostel)
      })
  })

  let mrr = 0
  packages.forEach((pkg) => {
    const activeSubs = getSubscriptionsForPackage(pkg, subs).filter(
      (sub) => sub.status === 'Active',
    )
    const months = Math.max(durationToMonths(pkg), 0.1)
    const monthly = (Number(pkg.finalPrice) || 0) / months
    mrr += monthly * activeSubs.length
  })

  return [
    {
      id: 'total',
      title: 'Total Packages',
      value: formatCount(total),
      change: formatChange(total, Math.max(total - 1, 0)),
      iconBg: '#00265C',
    },
    {
      id: 'active',
      title: 'Active Packages',
      value: formatCount(active),
      change: formatChange(active, Math.max(active - 1, 0)),
      iconBg: '#4CAF7A',
    },
    {
      id: 'inactive',
      title: 'Inactive Packages',
      value: formatCount(inactive),
      change: formatChange(inactive, Math.max(inactive - 1, 0)),
      iconBg: '#98A2B3',
    },
    {
      id: 'assigned',
      title: 'Hostels Assigned',
      value: formatCount(assignedHostelIds.size),
      change: formatChange(assignedHostelIds.size, Math.max(assignedHostelIds.size - 1, 0)),
      iconBg: '#7C3AED',
    },
    {
      id: 'mrr',
      title: 'Monthly Recurring Revenue',
      value: formatCurrency(Math.round(mrr)),
      change: formatChange(Math.round(mrr), Math.max(Math.round(mrr) - 1000, 1)),
      iconBg: '#12B76A',
    },
  ]
}

export function enrichPackageRow(pkg, subscriptions = []) {
  const assigned = getActiveAssignedCount(pkg, subscriptions)
  return {
    ...pkg,
    durationLabel: formatDurationLabel(pkg),
    priceLabel: formatCurrency(pkg.price, pkg.currency),
    discountLabel: pkg.discount ? `${pkg.discount}%` : '—',
    finalPriceLabel: formatCurrency(pkg.finalPrice, pkg.currency),
    assignedHostels: assigned,
    assignedLabel: String(assigned).padStart(2, '0'),
    createdLabel: formatHostelDate(pkg.createdAt),
  }
}

export function getSubscriptionStatus(startDate, endDate, explicitStatus) {
  if (explicitStatus === 'Cancelled') return 'Cancelled'
  if (explicitStatus === 'Pending') return 'Pending'

  const end = parseHostelDate(endDate)
  const start = parseHostelDate(startDate)
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  if (start && start > now) return 'Pending'
  if (end) {
    const endDay = new Date(end)
    endDay.setHours(0, 0, 0, 0)
    if (endDay < now) return 'Expired'
    const soon = new Date(now)
    soon.setDate(soon.getDate() + 7)
    if (endDay <= soon) return 'Expiring'
  }
  return explicitStatus === 'Expired' || explicitStatus === 'Expiring'
    ? explicitStatus
    : 'Active'
}
