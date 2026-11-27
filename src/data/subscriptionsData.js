export const SUBSCRIPTIONS_STORAGE_KEY = 'hostel-markaz-subscriptions-v1'

export const initialSubscriptions = [
  {
    id: 'SUB-2001',
    hostel: 'Sunrise Boys Hostel',
    plan: 'Premium',
    amount: 'PKR 5,000',
    startDate: '01 Nov, 2026',
    endDate: '01 Dec, 2026',
    status: 'Active',
  },
  {
    id: 'SUB-2002',
    hostel: 'Green View Hostel',
    plan: 'Basic',
    amount: 'PKR 2,000',
    startDate: '05 Nov, 2026',
    endDate: '05 Dec, 2026',
    status: 'Active',
  },
  {
    id: 'SUB-2003',
    hostel: 'City Inn Hostel',
    plan: 'Standard',
    amount: 'PKR 3,500',
    startDate: '01 Oct, 2026',
    endDate: '01 Nov, 2026',
    status: 'Expired',
  },
  {
    id: 'SUB-2004',
    hostel: 'Al-Noor Girls Hostel',
    plan: 'Premium',
    amount: 'PKR 5,000',
    startDate: '20 Oct, 2026',
    endDate: '20 Nov, 2026',
    status: 'Expiring',
  },
  {
    id: 'SUB-2005',
    hostel: 'Pearl Girls Hostel',
    plan: 'Standard',
    amount: 'PKR 3,500',
    startDate: '08 Nov, 2026',
    endDate: '08 Dec, 2026',
    status: 'Active',
  },
  {
    id: 'SUB-2006',
    hostel: 'Horizon Student Lodge',
    plan: 'Basic',
    amount: 'PKR 2,000',
    startDate: '12 Sep, 2026',
    endDate: '12 Oct, 2026',
    status: 'Expired',
  },
  {
    id: 'SUB-2007',
    hostel: 'Maple Leaf Hostel',
    plan: 'Premium',
    amount: 'PKR 5,000',
    startDate: '15 Nov, 2026',
    endDate: '15 Dec, 2026',
    status: 'Active',
  },
  {
    id: 'SUB-2008',
    hostel: 'Blue Sky Hostel',
    plan: 'Standard',
    amount: 'PKR 3,500',
    startDate: '10 Nov, 2026',
    endDate: '10 Dec, 2026',
    status: 'Pending',
  },
]

export function computeSubscriptionStats(items = []) {
  const total = items.length
  const active = items.filter((row) => row.status === 'Active').length
  const expiring = items.filter((row) => row.status === 'Expiring').length
  const expired = items.filter((row) => row.status === 'Expired').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    { id: 'total', title: 'Total Subscriptions', value: fmt(total), change: '+13%', iconBg: '#00265C' },
    { id: 'active', title: 'Active Plans', value: fmt(active), change: '+08%', iconBg: '#4CAF7A' },
    { id: 'expiring', title: 'Expiring Soon', value: fmt(expiring), change: '+04%', iconBg: '#FF9800' },
    { id: 'expired', title: 'Expired', value: fmt(expired), change: '+02%', iconBg: '#9783D2' },
  ]
}
