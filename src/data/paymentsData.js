export const PAYMENTS_STORAGE_KEY = 'hostel-markaz-payments-v1'

export const initialPayments = [
  {
    id: 'PAY-3001',
    hostel: 'Sunrise Boys Hostel',
    method: 'Bank Transfer',
    amount: 'PKR 5,000',
    date: '08 Nov, 2026',
    status: 'Paid',
  },
  {
    id: 'PAY-3002',
    hostel: 'Green View Hostel',
    method: 'JazzCash',
    amount: 'PKR 2,000',
    date: '08 Nov, 2026',
    status: 'Pending',
  },
  {
    id: 'PAY-3003',
    hostel: 'City Inn Hostel',
    method: 'Bank Transfer',
    amount: 'PKR 3,500',
    date: '07 Nov, 2026',
    status: 'Paid',
  },
  {
    id: 'PAY-3004',
    hostel: 'Al-Noor Girls Hostel',
    method: 'EasyPaisa',
    amount: 'PKR 5,000',
    date: '07 Nov, 2026',
    status: 'Failed',
  },
  {
    id: 'PAY-3005',
    hostel: 'Pearl Girls Hostel',
    method: 'Bank Transfer',
    amount: 'PKR 3,500',
    date: '06 Nov, 2026',
    status: 'Paid',
  },
  {
    id: 'PAY-3006',
    hostel: 'Horizon Student Lodge',
    method: 'Card',
    amount: 'PKR 2,000',
    date: '05 Nov, 2026',
    status: 'Pending',
  },
  {
    id: 'PAY-3007',
    hostel: 'Maple Leaf Hostel',
    method: 'Bank Transfer',
    amount: 'PKR 5,000',
    date: '04 Nov, 2026',
    status: 'Paid',
  },
  {
    id: 'PAY-3008',
    hostel: 'Blue Sky Hostel',
    method: 'JazzCash',
    amount: 'PKR 3,500',
    date: '03 Nov, 2026',
    status: 'Paid',
  },
]

function formatChange(current, previous) {
  if (!previous) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - previous) / previous) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function computePaymentStats(items = []) {
  const total = items.length
  const paid = items.filter((row) => row.status === 'Paid').length
  const pending = items.filter((row) => row.status === 'Pending').length
  const failed = items.filter((row) => row.status === 'Failed').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    { id: 'total', title: 'Total Payments', value: fmt(total), change: formatChange(total, Math.max(total - 1, 0)), iconBg: '#00265C' },
    { id: 'paid', title: 'Paid', value: fmt(paid), change: formatChange(paid, Math.max(paid - 1, 0)), iconBg: '#4CAF7A' },
    { id: 'pending', title: 'Pending', value: fmt(pending), change: formatChange(pending, Math.max(pending - 1, 0)), iconBg: '#FF9800' },
    { id: 'failed', title: 'Failed', value: fmt(failed), change: formatChange(failed, Math.max(failed - 1, 0)), iconBg: '#EF8580' },
  ]
}
