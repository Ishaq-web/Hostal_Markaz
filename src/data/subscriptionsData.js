export const SUBSCRIPTIONS_STORAGE_KEY = 'hostel-markaz-subscriptions-v1'

export const SUBSCRIPTION_STATUS_OPTIONS = [
  'Active',
  'Expired',
  'Pending',
  'Cancelled',
  'Expiring',
]

export const PAYMENT_STATUS_OPTIONS = ['Paid', 'Pending', 'Failed']

export const initialSubscriptions = [
  {
    id: 'SUB-2001',
    hostelId: 'HST-1001',
    hostel: 'Sunrise Boys Hostel',
    packageId: 'PKG-1003',
    plan: 'Premium Package',
    amount: 'PKR 4,750',
    duration: 'Monthly',
    startDate: '01 Nov, 2026',
    endDate: '01 Dec, 2026',
    status: 'Active',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2002',
    hostelId: 'HST-1002',
    hostel: 'Green View Hostel',
    packageId: 'PKG-1001',
    plan: 'Basic Package',
    amount: 'PKR 2,000',
    duration: 'Monthly',
    startDate: '05 Nov, 2026',
    endDate: '05 Dec, 2026',
    status: 'Active',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2003',
    hostelId: 'HST-1003',
    hostel: 'City Inn Hostel',
    packageId: 'PKG-1002',
    plan: 'Standard Package',
    amount: 'PKR 3,500',
    duration: 'Monthly',
    startDate: '01 Oct, 2026',
    endDate: '01 Nov, 2026',
    status: 'Expired',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2004',
    hostelId: 'HST-1004',
    hostel: 'Al-Noor Girls Hostel',
    packageId: 'PKG-1003',
    plan: 'Premium Package',
    amount: 'PKR 4,750',
    duration: 'Monthly',
    startDate: '20 Oct, 2026',
    endDate: '20 Nov, 2026',
    status: 'Expiring',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2005',
    hostelId: 'HST-1005',
    hostel: 'Pearl Girls Hostel',
    packageId: 'PKG-1002',
    plan: 'Standard Package',
    amount: 'PKR 3,500',
    duration: 'Monthly',
    startDate: '08 Nov, 2026',
    endDate: '08 Dec, 2026',
    status: 'Active',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2006',
    hostelId: 'HST-1006',
    hostel: 'Horizon Student Lodge',
    packageId: 'PKG-1001',
    plan: 'Basic Package',
    amount: 'PKR 2,000',
    duration: 'Monthly',
    startDate: '12 Sep, 2026',
    endDate: '12 Oct, 2026',
    status: 'Expired',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2007',
    hostelId: 'HST-1007',
    hostel: 'Maple Leaf Hostel',
    packageId: 'PKG-1003',
    plan: 'Premium Package',
    amount: 'PKR 4,750',
    duration: 'Monthly',
    startDate: '15 Nov, 2026',
    endDate: '15 Dec, 2026',
    status: 'Active',
    paymentStatus: 'Paid',
  },
  {
    id: 'SUB-2008',
    hostelId: 'HST-1008',
    hostel: 'Blue Sky Hostel',
    packageId: 'PKG-1002',
    plan: 'Standard Package',
    amount: 'PKR 3,500',
    duration: 'Monthly',
    startDate: '10 Nov, 2026',
    endDate: '10 Dec, 2026',
    status: 'Pending',
    paymentStatus: 'Pending',
  },
]

function formatChange(current, previous) {
  if (!previous) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - previous) / previous) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function computeSubscriptionStats(items = []) {
  const total = items.length
  const active = items.filter((row) => row.status === 'Active').length
  const expiring = items.filter((row) => row.status === 'Expiring').length
  const expired = items.filter((row) => row.status === 'Expired' || row.status === 'Cancelled').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    {
      id: 'total',
      title: 'Total Subscriptions',
      value: fmt(total),
      change: formatChange(total, Math.max(total - 1, 0)),
      iconBg: '#00265C',
    },
    {
      id: 'active',
      title: 'Active Plans',
      value: fmt(active),
      change: formatChange(active, Math.max(active - 1, 0)),
      iconBg: '#4CAF7A',
    },
    {
      id: 'expiring',
      title: 'Expiring Soon',
      value: fmt(expiring),
      change: formatChange(expiring, Math.max(expiring - 1, 0)),
      iconBg: '#FF9800',
    },
    {
      id: 'expired',
      title: 'Expired',
      value: fmt(expired),
      change: formatChange(expired, Math.max(expired - 1, 0)),
      iconBg: '#EF8580',
    },
  ]
}

export function findSubscriptionForHostel(subscriptions = [], hostel) {
  if (!hostel) return null
  const byId = subscriptions.find(
    (row) =>
      row.hostelId === hostel.id &&
      ['Active', 'Pending', 'Expiring'].includes(row.status),
  )
  if (byId) return byId

  const name = String(hostel.hostel || '').toLowerCase()
  return (
    subscriptions.find(
      (row) =>
        String(row.hostel || '').toLowerCase() === name &&
        ['Active', 'Pending', 'Expiring'].includes(row.status),
    ) ||
    subscriptions.find(
      (row) =>
        row.hostelId === hostel.id ||
        String(row.hostel || '').toLowerCase() === name,
    ) ||
    null
  )
}
