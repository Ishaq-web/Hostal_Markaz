export const DATE_FILTERS = ['Date', 'Today', 'This Week', 'This Month']
export const PLAN_FILTERS = ['Plan', 'Basic', 'Standard', 'Premium']
export const STATUS_FILTERS = ['Status', 'Pending', 'Approved', 'Rejected']
export const ACTIVITY_OPTIONS = ['Active', 'Inactive']
export const PLAN_OPTIONS = ['Basic', 'Standard', 'Premium']
export const STATUS_OPTIONS = ['Pending', 'Approved', 'Rejected']

export const PAGE_SIZE = 7
export const HOSTELS_STORAGE_KEY = 'hostel-markaz-hostels-v1'

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function formatHostelDate(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]}, ${d.getFullYear()}`
}

export function parseHostelDate(value) {
  if (!value) return null
  if (value instanceof Date) return value
  if (typeof value === 'number') return new Date(value)

  const match = String(value).match(/^(\d{1,2})\s+([A-Za-z]{3}),\s+(\d{4})$/)
  if (match) {
    const day = Number(match[1])
    const month = MONTHS.findIndex((m) => m.toLowerCase() === match[2].toLowerCase())
    const year = Number(match[3])
    if (month >= 0) return new Date(year, month, day)
  }

  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function matchesDateFilter(dateValue, filter) {
  if (!filter || filter === 'Date') return true
  const date = parseHostelDate(dateValue)
  if (!date) return false

  const today = startOfDay(new Date())
  const target = startOfDay(date)

  if (filter === 'Today') {
    return target.getTime() === today.getTime()
  }

  if (filter === 'This Week') {
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay())
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)
    return target >= weekStart && target <= weekEnd
  }

  if (filter === 'This Month') {
    return (
      target.getMonth() === today.getMonth() &&
      target.getFullYear() === today.getFullYear()
    )
  }

  return true
}

export function createHostelId(existing = []) {
  const max = existing.reduce((highest, row) => {
    const match = String(row.id || '').match(/HST-(\d+)/i)
    const num = match ? Number(match[1]) : 0
    return Math.max(highest, num)
  }, 1000)
  return `HST-${max + 1}`
}

export function normalizeHostel(input = {}, existing = []) {
  const status = STATUS_OPTIONS.includes(input.status) ? input.status : 'Pending'
  const plan = String(input.plan || '').trim() || 'Basic'
  const activity =
    input.activity === 'Inactive' || input.activity === 'Active'
      ? input.activity
      : status === 'Rejected'
        ? 'Inactive'
        : 'Active'

  const createdAt = input.createdAt || parseHostelDate(input.date)?.toISOString() || new Date().toISOString()
  const date = input.date || formatHostelDate(createdAt)

  return {
    id: input.id || createHostelId(existing),
    hostel: String(input.hostel || '').trim(),
    admin: String(input.admin || '').trim(),
    city: String(input.city || '').trim(),
    email: String(input.email || '').trim(),
    phone: String(input.phone || '').trim(),
    cnic: String(input.cnic || '').trim(),
    password: String(input.password || '').trim(),
    logo: String(input.logo || '').trim(),
    address: String(input.address || '').trim(),
    plan,
    packageId: input.packageId || '',
    subscriptionId: input.subscriptionId || '',
    subscriptionStart: input.subscriptionStart || '',
    subscriptionEnd: input.subscriptionEnd || '',
    subscriptionStatus: input.subscriptionStatus || '',
    status,
    activity,
    date,
    createdAt,
    updatedAt: input.updatedAt || new Date().toISOString(),
  }
}

export function computeHostelStats(hostels = []) {
  // Imported lazily-shaped helpers to avoid circular import with utils/stats
  const formatCount = (value) => (value < 10 ? String(value).padStart(2, '0') : String(value))
  const formatChange = (current, previous) => {
    if (!previous) return current > 0 ? '+100%' : '+00%'
    const delta = Math.round(((current - previous) / previous) * 100)
    const abs = Math.min(Math.abs(delta), 99)
    return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
  }

  const total = hostels.length
  const active = hostels.filter((row) => row.activity === 'Active').length
  const inactive = hostels.filter((row) => row.activity === 'Inactive').length
  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)
  const prevMonthStart = new Date(monthStart.getFullYear(), monthStart.getMonth() - 1, 1)
  const prevMonthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth(), 0, 23, 59, 59, 999)

  const newHostels = hostels.filter((row) => {
    const created = parseHostelDate(row.createdAt || row.date)
    return created ? created >= monthStart : row.status === 'Pending'
  }).length

  const newLastMonth = hostels.filter((row) => {
    const created = parseHostelDate(row.createdAt || row.date)
    return created && created >= prevMonthStart && created <= prevMonthEnd
  }).length

  const createdThisMonth = hostels.filter((row) => {
    const created = parseHostelDate(row.createdAt || row.date)
    return created && created >= monthStart
  }).length
  const createdLastMonth = newLastMonth

  return [
    {
      id: 'total-hostels',
      title: 'Total Hostels',
      value: formatCount(total),
      change: formatChange(createdThisMonth || total, createdLastMonth || Math.max(total - createdThisMonth, 1)),
      iconBg: '#00265C',
    },
    {
      id: 'active-hostels',
      title: 'Active Hostels',
      value: formatCount(active),
      change: formatChange(active, Math.max(active - createdThisMonth, 0) || Math.max(active - 1, 0)),
      iconBg: '#4CAF7A',
    },
    {
      id: 'inactive-hostels',
      title: 'Inactive Hostels',
      value: formatCount(inactive),
      change: formatChange(inactive, Math.max(inactive - 1, 0)),
      iconBg: '#98A2B3',
    },
    {
      id: 'new-hostels',
      title: 'New Hostels',
      value: formatCount(newHostels),
      change: formatChange(newHostels, newLastMonth),
      iconBg: '#FF9800',
    },
  ]
}

export const initialHostelsList = [
  {
    id: 'HST-1001',
    hostel: 'Sunrise Boys Hostel',
    admin: 'Ahmad Khan',
    city: 'Lahore',
    email: 'ahmad@sunrise.com',
    phone: '0300-1111111',
    address: 'Model Town, Lahore',
    plan: 'Standard',
    date: '08 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-08T10:00:00.000Z',
  },
  {
    id: 'HST-1002',
    hostel: 'Green View Hostel',
    admin: 'Sara Ali',
    city: 'Karachi',
    email: 'sara@greenview.com',
    phone: '0300-2222222',
    address: 'Clifton, Karachi',
    plan: 'Basic',
    date: '08 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-08T10:05:00.000Z',
  },
  {
    id: 'HST-1003',
    hostel: 'City Inn Hostel',
    admin: 'Usman Raza',
    city: 'Multan',
    email: 'usman@cityinn.com',
    phone: '0300-3333333',
    address: 'Cantt, Multan',
    plan: 'Standard',
    date: '08 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-08T10:10:00.000Z',
  },
  {
    id: 'HST-1004',
    hostel: 'Al-Noor Girls Hostel',
    admin: 'Hina Malik',
    city: 'Lahore',
    email: 'hina@alnoor.com',
    phone: '0300-4444444',
    address: 'Johar Town, Lahore',
    plan: 'Premium',
    date: '08 Nov, 2026',
    status: 'Approved',
    activity: 'Active',
    createdAt: '2026-11-08T10:15:00.000Z',
  },
  {
    id: 'HST-1005',
    hostel: 'Sunrise Boys Hostel',
    admin: 'Ali Hassan',
    city: 'Peshawar',
    email: 'ali@sunrise.com',
    phone: '0300-5555555',
    address: 'University Road, Peshawar',
    plan: 'Basic',
    date: '08 Nov, 2026',
    status: 'Rejected',
    activity: 'Inactive',
    createdAt: '2026-11-08T10:20:00.000Z',
  },
  {
    id: 'HST-1006',
    hostel: 'Green View Hostel',
    admin: 'Ali Khan',
    city: 'Lahore',
    email: 'alikhan@greenview.com',
    phone: '0300-6666666',
    address: 'Gulberg, Lahore',
    plan: 'Premium',
    date: '08 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-08T10:25:00.000Z',
  },
  {
    id: 'HST-1007',
    hostel: 'City Inn Hostel',
    admin: 'Ahmad Khan',
    city: 'Faisalabad',
    email: 'ahmad@cityinn.com',
    phone: '0300-7777777',
    address: 'D Ground, Faisalabad',
    plan: 'Standard',
    date: '08 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-08T10:30:00.000Z',
  },
  {
    id: 'HST-1008',
    hostel: 'Pearl Girls Hostel',
    admin: 'Ayesha Noor',
    city: 'Islamabad',
    email: 'ayesha@pearl.com',
    phone: '0300-8888888',
    address: 'F-10, Islamabad',
    plan: 'Premium',
    date: '07 Nov, 2026',
    status: 'Approved',
    activity: 'Active',
    createdAt: '2026-11-07T09:00:00.000Z',
  },
  {
    id: 'HST-1009',
    hostel: 'Horizon Student Lodge',
    admin: 'Bilal Ahmed',
    city: 'Lahore',
    email: 'bilal@horizon.com',
    phone: '0300-9999999',
    address: 'Canal Road, Lahore',
    plan: 'Standard',
    date: '06 Nov, 2026',
    status: 'Approved',
    activity: 'Active',
    createdAt: '2026-11-06T09:00:00.000Z',
  },
  {
    id: 'HST-1010',
    hostel: 'Campus Care Hostel',
    admin: 'Imran Qureshi',
    city: 'Faisalabad',
    email: 'imran@campus.com',
    phone: '0311-1010101',
    address: 'University Town, Faisalabad',
    plan: 'Basic',
    date: '05 Nov, 2026',
    status: 'Rejected',
    activity: 'Inactive',
    createdAt: '2026-11-05T09:00:00.000Z',
  },
  {
    id: 'HST-1011',
    hostel: 'Blue Sky Hostel',
    admin: 'Fatima Zahra',
    city: 'Multan',
    email: 'fatima@bluesky.com',
    phone: '0311-1111111',
    address: 'Bosan Road, Multan',
    plan: 'Premium',
    date: '04 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-04T09:00:00.000Z',
  },
  {
    id: 'HST-1012',
    hostel: 'Maple Leaf Hostel',
    admin: 'Omar Farooq',
    city: 'Rawalpindi',
    email: 'omar@maple.com',
    phone: '0311-1212121',
    address: 'Saddar, Rawalpindi',
    plan: 'Standard',
    date: '03 Nov, 2026',
    status: 'Approved',
    activity: 'Active',
    createdAt: '2026-11-03T09:00:00.000Z',
  },
  {
    id: 'HST-1013',
    hostel: 'River Side Hostel',
    admin: 'Nadia Shah',
    city: 'Peshawar',
    email: 'nadia@riverside.com',
    phone: '0311-1313131',
    address: 'Hayatabad, Peshawar',
    plan: 'Basic',
    date: '02 Nov, 2026',
    status: 'Approved',
    activity: 'Inactive',
    createdAt: '2026-11-02T09:00:00.000Z',
  },
  {
    id: 'HST-1014',
    hostel: 'Mountain View Hostel',
    admin: 'Hassan Malik',
    city: 'Karachi',
    email: 'hassan@mountain.com',
    phone: '0311-1414141',
    address: 'North Nazimabad, Karachi',
    plan: 'Standard',
    date: '01 Nov, 2026',
    status: 'Pending',
    activity: 'Active',
    createdAt: '2026-11-01T09:00:00.000Z',
  },
]

// Keep previous export name for compatibility
export const hostelsList = initialHostelsList
export const hostelStats = computeHostelStats(initialHostelsList)
