import { parseHostelDate } from './hostelsData'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const stats = [
  {
    id: 'total-hostels',
    title: 'Total Hostels',
    value: '256',
    change: '+11%',
    iconBg: '#00265C',
    icon: 'building',
    bars: [18, 30, 24, 40, 34],
    barColor: '#00265C',
  },
  {
    id: 'active-hostels',
    title: 'Active Hostels',
    value: '202',
    change: '+08%',
    iconBg: '#4CAF7A',
    icon: 'home',
    bars: [20, 34, 26, 42, 36],
    barColor: '#4CAF7A',
  },
  {
    id: 'total-subscriptions',
    title: 'Total Subscriptions',
    value: '188',
    change: '+13%',
    iconBg: '#00265C',
    icon: 'star',
    bars: [16, 28, 22, 38, 32],
    barColor: '#00265C',
  },
  {
    id: 'pending-approvals',
    title: 'Pending Approvals',
    value: '24',
    change: '+14%',
    iconBg: '#FF9800',
    icon: 'file',
    bars: [14, 26, 20, 36, 30],
    barColor: '#FF9800',
  },
  {
    id: 'total-payments',
    title: 'Total Payments',
    value: '$22.8k',
    change: '+11%',
    iconBg: '#4CAF7A',
    icon: 'wallet',
    bars: [18, 30, 24, 40, 34],
    barColor: '#4CAF7A',
  },
  {
    id: 'monthly-revenue',
    title: 'Monthly Revenue',
    value: '$8.8k',
    change: '+08%',
    iconBg: '#7894C8',
    icon: 'dollar',
    bars: [20, 32, 26, 42, 36],
    barColor: '#7894C8',
  },
  {
    id: 'expired',
    title: 'Expired',
    value: '20',
    change: '+13%',
    iconBg: '#EF8580',
    icon: 'clock',
    bars: [14, 26, 20, 36, 30],
    barColor: '#EF8580',
  },
  {
    id: 'expiring-soon',
    title: 'Expiring Soon',
    value: '04',
    change: '+14%',
    iconBg: '#FF9800',
    icon: 'hourglass',
    bars: [12, 24, 18, 34, 28],
    barColor: '#FF9800',
  },
]

export const paymentBars = [
  { month: 'Jan', value: 2.4 },
  { month: 'Feb', value: 3.6 },
  { month: 'Mar', value: 6.4, active: true },
  { month: 'Apr', value: 2.9 },
  { month: 'May', value: 4.3 },
  { month: 'Jun', value: 3.2 },
]

export const subscriptionSegments = [
  { label: 'Basic', value: 72, color: '#00265C' },
  { label: 'Standard', value: 17, color: '#6B84B8' },
  { label: 'Premium', value: 11, color: '#C8D0E0' },
]

export const growthPoints = [
  { month: 'Jan', value: 22 },
  { month: 'Feb', value: 48 },
  { month: 'Mar', value: 30 },
  { month: 'Apr', value: 58 },
  { month: 'May', value: 34 },
  { month: 'Jun', value: 52 },
]

export const approvalRows = [
  { hostel: 'Sunrise Hostel', plan: 'Premium', status: 'Pending' },
  { hostel: 'City Nest Hostel', plan: 'Standard', status: 'Pending' },
  { hostel: 'Green Valley Hostel', plan: 'Basic', status: 'Pending' },
  { hostel: 'Mountain View Hostel', plan: 'Premium', status: 'Pending' },
  { hostel: 'River Side Hostel', plan: 'Standard', status: 'Pending' },
]

export const paymentRows = [
  { hostel: 'Sunrise Hostel', amount: 'PKR 5,000', status: 'Paid' },
  { hostel: 'City Nest Hostel', amount: 'PKR 3,500', status: 'Pending' },
  { hostel: 'Green Valley Hostel', amount: 'PKR 2,000', status: 'Paid' },
  { hostel: 'Mountain View Hostel', amount: 'PKR 5,000', status: 'Paid' },
  { hostel: 'River Side Hostel', amount: 'PKR 3,500', status: 'Pending' },
]

export const addedHostelRows = [
  { hostel: 'Sunrise Hostel', city: 'Peshawar', status: 'Pending' },
  { hostel: 'City Nest Hostel', city: 'Islamabad', status: 'Pending' },
  { hostel: 'Green Valley Hostel', city: 'Lahore', status: 'Pending' },
  { hostel: 'Mountain View Hostel', city: 'Karachi', status: 'Pending' },
  { hostel: 'River Side Hostel', city: 'Peshawar', status: 'Pending' },
]

function formatCount(value) {
  return value < 10 ? String(value).padStart(2, '0') : String(value)
}

function formatChange(current, baseline) {
  if (!baseline) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - baseline) / baseline) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function parseAmountValue(amount) {
  const numeric = Number(String(amount || '').replace(/[^0-9.]/g, ''))
  return Number.isFinite(numeric) ? numeric : 0
}

function formatMoneyShort(amount) {
  if (amount >= 1000) {
    const value = amount / 1000
    return `PKR ${value >= 10 ? value.toFixed(0) : value.toFixed(1)}k`
  }
  return `PKR ${Math.round(amount)}`
}

function sparkBars(seedValues = []) {
  if (!seedValues.length) return [12, 18, 14, 22, 16]
  const max = Math.max(...seedValues, 1)
  return seedValues.slice(-5).map((value) => Math.max(8, Math.round((value / max) * 40)))
}

function monthWindow(monthCount) {
  const months = []
  const cursor = new Date()
  cursor.setDate(1)
  cursor.setHours(0, 0, 0, 0)
  for (let i = monthCount - 1; i >= 0; i -= 1) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth() - i, 1)
    months.push({
      key: `${date.getFullYear()}-${date.getMonth()}`,
      month: MONTHS[date.getMonth()],
      year: date.getFullYear(),
      monthIndex: date.getMonth(),
      type: 'month',
    })
  }
  return months
}

function weekWindow(weekCount = 7) {
  const weeks = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  for (let i = weekCount - 1; i >= 0; i -= 1) {
    const end = new Date(today)
    end.setDate(today.getDate() - i * 7)
    const start = new Date(end)
    start.setDate(end.getDate() - 6)
    weeks.push({
      key: `w-${start.toISOString().slice(0, 10)}`,
      month: `${start.getDate()}/${start.getMonth() + 1}`,
      start,
      end,
      type: 'week',
    })
  }
  return weeks
}

function yearWindow(yearCount = 4) {
  const years = []
  const currentYear = new Date().getFullYear()
  for (let i = yearCount - 1; i >= 0; i -= 1) {
    const year = currentYear - i
    years.push({
      key: `y-${year}`,
      month: String(year),
      year,
      type: 'year',
    })
  }
  return years
}

export function rangeToMonthCount(range) {
  if (range === 'Weekly' || range === '3 months') return 3
  if (range === 'Yearly' || range === '12 months') return 12
  if (range === 'Monthly' || range === '6 months') return 6
  return 6
}

export function normalizeChartRange(range) {
  if (range === 'Weekly' || range === '3 months') return 'Weekly'
  if (range === 'Yearly' || range === '12 months') return 'Yearly'
  return 'Monthly'
}

function buildSlots(range) {
  const normalized = normalizeChartRange(range)
  if (normalized === 'Weekly') return weekWindow(7)
  if (normalized === 'Yearly') return yearWindow(4)
  return monthWindow(6)
}

function matchesSlot(date, slot) {
  if (!date) return false
  if (slot.type === 'week') {
    return date >= slot.start && date <= slot.end
  }
  if (slot.type === 'year') {
    return date.getFullYear() === slot.year
  }
  return date.getMonth() === slot.monthIndex && date.getFullYear() === slot.year
}

export function buildPaymentBars(payments = [], range = 'Monthly') {
  const slots = buildSlots(range)
  const totals = slots.map((slot) => {
    const value =
      payments
        .filter((row) => row.status === 'Paid')
        .filter((row) => matchesSlot(parseHostelDate(row.date || row.updatedAt), slot))
        .reduce((sum, row) => sum + parseAmountValue(row.amount), 0) / 1000

    return {
      month: slot.month,
      value: Number(value.toFixed(1)),
    }
  })

  const maxIndex = totals.reduce(
    (best, bar, index) => (bar.value >= totals[best].value ? index : best),
    0,
  )

  return totals.map((bar, index) => ({
    ...bar,
    active: index === maxIndex && bar.value > 0,
  }))
}

export function buildGrowthPoints(hostels = [], range = 'Monthly') {
  const slots = buildSlots(range)
  let running = 0

  if (!slots.length) return []

  let windowStart
  if (slots[0].type === 'week') windowStart = slots[0].start
  else if (slots[0].type === 'year') windowStart = new Date(slots[0].year, 0, 1)
  else windowStart = new Date(slots[0].year, slots[0].monthIndex, 1)

  running = hostels.filter((row) => {
    const date = parseHostelDate(row.createdAt || row.date)
    return date && date < windowStart
  }).length

  return slots.map((slot) => {
    const added = hostels.filter((row) => {
      const date = parseHostelDate(row.createdAt || row.date)
      return matchesSlot(date, slot)
    }).length
    running += added
    return {
      month: slot.month,
      value: Math.max(running, added),
    }
  })
}

export function buildSubscriptionSegments(subscriptions = []) {
  const counts = { Basic: 0, Standard: 0, Premium: 0 }
  subscriptions.forEach((row) => {
    if (counts[row.plan] != null) counts[row.plan] += 1
  })
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0)

  if (!total) {
    return [
      { label: 'Basic', value: 0, color: '#00265C' },
      { label: 'Standard', value: 0, color: '#6B84B8' },
      { label: 'Premium', value: 0, color: '#C8D0E0' },
    ]
  }

  const basic = Math.round((counts.Basic / total) * 100)
  const standard = Math.round((counts.Standard / total) * 100)
  const premium = Math.max(0, 100 - basic - standard)

  return [
    { label: 'Basic', value: basic, color: '#00265C' },
    { label: 'Standard', value: standard, color: '#6B84B8' },
    { label: 'Premium', value: premium, color: '#C8D0E0' },
  ]
}

export function buildRecentApprovalRows(approvals = [], limit = 5) {
  return [...approvals]
    .sort((a, b) => {
      const da = parseHostelDate(a.updatedAt || a.date)?.getTime() || 0
      const db = parseHostelDate(b.updatedAt || b.date)?.getTime() || 0
      return db - da
    })
    .slice(0, limit)
    .map((row) => ({
      id: row.id,
      hostel: row.hostel,
      plan: row.plan,
      status: row.status,
      href: `/approvals/${encodeURIComponent(row.id)}`,
    }))
}

export function buildRecentPaymentRows(payments = [], limit = 5) {
  return [...payments]
    .sort((a, b) => {
      const da = parseHostelDate(a.updatedAt || a.date)?.getTime() || 0
      const db = parseHostelDate(b.updatedAt || b.date)?.getTime() || 0
      return db - da
    })
    .slice(0, limit)
    .map((row) => ({
      id: row.id,
      hostel: row.hostel,
      amount: row.amount,
      status: row.status,
      href: '/payments',
    }))
}

export function buildRecentHostelRows(hostels = [], limit = 5) {
  return [...hostels]
    .sort((a, b) => {
      const da = parseHostelDate(a.createdAt || a.date)?.getTime() || 0
      const db = parseHostelDate(b.createdAt || b.date)?.getTime() || 0
      return db - da
    })
    .slice(0, limit)
    .map((row) => ({
      id: row.id,
      hostel: row.hostel,
      city: row.city,
      status: row.status,
      href: '/hostels',
    }))
}

export function computeDashboardStats({
  hostels = [],
  approvals = [],
  payments = [],
  subscriptions = [],
} = {}) {
  const totalHostels = hostels.length
  const activeHostels = hostels.filter((row) => row.activity === 'Active').length
  const totalSubscriptions = subscriptions.length
  const pendingApprovals = approvals.filter((row) => row.status === 'Pending').length
  const paidPayments = payments.filter((row) => row.status === 'Paid')
  const totalPaymentsAmount = paidPayments.reduce(
    (sum, row) => sum + parseAmountValue(row.amount),
    0,
  )

  const now = new Date()
  const monthlyRevenue = paidPayments
    .filter((row) => {
      const date = parseHostelDate(row.date || row.updatedAt)
      return (
        date &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      )
    })
    .reduce((sum, row) => sum + parseAmountValue(row.amount), 0)

  const expired = subscriptions.filter((row) => row.status === 'Expired').length
  const expiringSoon = subscriptions.filter((row) => row.status === 'Expiring').length

  const paymentSpark = buildPaymentBars(payments, 'Monthly').map((bar) => bar.value * 10)
  const growthSpark = buildGrowthPoints(hostels, 'Monthly').map((point) => point.value)

  return [
    {
      id: 'total-hostels',
      title: 'Total Hostels',
      value: formatCount(totalHostels),
      change: formatChange(totalHostels, Math.max(totalHostels - 2, 1)),
      iconBg: '#00265C',
      icon: 'building',
      bars: sparkBars(growthSpark),
      barColor: '#00265C',
    },
    {
      id: 'active-hostels',
      title: 'Active Hostels',
      value: formatCount(activeHostels),
      change: formatChange(activeHostels, Math.max(activeHostels - 1, 1)),
      iconBg: '#4CAF7A',
      icon: 'home',
      bars: sparkBars(
        growthSpark.map((value, index) => Math.max(4, value - index)),
      ),
      barColor: '#4CAF7A',
    },
    {
      id: 'total-subscriptions',
      title: 'Total Subscriptions',
      value: formatCount(totalSubscriptions),
      change: formatChange(totalSubscriptions, Math.max(totalSubscriptions - 1, 1)),
      iconBg: '#00265C',
      icon: 'star',
      bars: sparkBars([
        totalSubscriptions - 3,
        totalSubscriptions - 2,
        totalSubscriptions - 1,
        totalSubscriptions,
        totalSubscriptions + 1,
      ]),
      barColor: '#00265C',
    },
    {
      id: 'pending-approvals',
      title: 'Pending Approvals',
      value: formatCount(pendingApprovals),
      change: formatChange(pendingApprovals, Math.max(pendingApprovals - 1, 0) || 1),
      iconBg: '#FF9800',
      icon: 'file',
      bars: sparkBars([
        pendingApprovals + 2,
        pendingApprovals + 1,
        pendingApprovals,
        Math.max(pendingApprovals - 1, 0),
        pendingApprovals,
      ]),
      barColor: '#FF9800',
    },
    {
      id: 'total-payments',
      title: 'Total Payments',
      value: formatMoneyShort(totalPaymentsAmount),
      change: formatChange(paidPayments.length, Math.max(paidPayments.length - 1, 1)),
      iconBg: '#4CAF7A',
      icon: 'wallet',
      bars: sparkBars(paymentSpark),
      barColor: '#4CAF7A',
    },
    {
      id: 'monthly-revenue',
      title: 'Monthly Revenue',
      value: formatMoneyShort(monthlyRevenue),
      change: formatChange(monthlyRevenue || 1, Math.max(monthlyRevenue * 0.9, 1)),
      iconBg: '#7894C8',
      icon: 'dollar',
      bars: sparkBars(paymentSpark.map((value) => value * 0.8)),
      barColor: '#7894C8',
    },
    {
      id: 'expired',
      title: 'Expired',
      value: formatCount(expired),
      change: formatChange(expired, Math.max(expired - 1, 0) || 1),
      iconBg: '#EF8580',
      icon: 'clock',
      bars: sparkBars([expired + 2, expired + 1, expired, expired + 1, expired]),
      barColor: '#EF8580',
    },
    {
      id: 'expiring-soon',
      title: 'Expiring Soon',
      value: formatCount(expiringSoon),
      change: formatChange(expiringSoon, Math.max(expiringSoon - 1, 0) || 1),
      iconBg: '#FF9800',
      icon: 'hourglass',
      bars: sparkBars([
        expiringSoon + 1,
        expiringSoon,
        expiringSoon + 2,
        expiringSoon,
        expiringSoon + 1,
      ]),
      barColor: '#FF9800',
    },
  ]
}
