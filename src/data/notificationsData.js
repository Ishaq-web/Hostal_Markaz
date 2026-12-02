export const NOTIFICATIONS_STORAGE_KEY = 'hostel-markaz-notifications-v1'

export const initialNotifications = [
  {
    id: 'NTF-4001',
    title: 'New subscription request',
    message: 'Sunrise Boys Hostel requested a Premium plan approval.',
    type: 'Approval',
    date: '08 Nov, 2026',
    status: 'Unread',
  },
  {
    id: 'NTF-4002',
    title: 'Payment received',
    message: 'PKR 5,000 payment confirmed for Al-Noor Girls Hostel.',
    type: 'Payment',
    date: '08 Nov, 2026',
    status: 'Unread',
  },
  {
    id: 'NTF-4003',
    title: 'Hostel expired soon',
    message: 'Al-Noor Girls Hostel subscription expires on 20 Nov, 2026.',
    type: 'Alert',
    date: '07 Nov, 2026',
    status: 'Read',
  },
  {
    id: 'NTF-4004',
    title: 'Support ticket opened',
    message: 'A new ticket was opened by City Inn Hostel admin.',
    type: 'Ticket',
    date: '07 Nov, 2026',
    status: 'Unread',
  },
  {
    id: 'NTF-4005',
    title: 'Payment failed',
    message: 'EasyPaisa payment failed for Al-Noor Girls Hostel.',
    type: 'Payment',
    date: '06 Nov, 2026',
    status: 'Read',
  },
  {
    id: 'NTF-4006',
    title: 'New hostel registered',
    message: 'Maple Leaf Hostel was added and awaits review.',
    type: 'Hostel',
    date: '05 Nov, 2026',
    status: 'Read',
  },
  {
    id: 'NTF-4007',
    title: 'Plan renewed',
    message: 'Green View Hostel Basic plan was renewed successfully.',
    type: 'Subscription',
    date: '04 Nov, 2026',
    status: 'Unread',
  },
]

function formatChange(current, previous) {
  if (!previous) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - previous) / previous) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function computeNotificationStats(items = []) {
  const total = items.length
  const unread = items.filter((row) => row.status === 'Unread').length
  const read = items.filter((row) => row.status === 'Read').length
  const alerts = items.filter((row) => row.type === 'Alert').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    { id: 'total', title: 'Total Notifications', value: fmt(total), change: formatChange(total, Math.max(total - 1, 0)), iconBg: '#00265C' },
    { id: 'unread', title: 'Unread', value: fmt(unread), change: formatChange(unread, Math.max(unread - 1, 0)), iconBg: '#FF9800' },
    { id: 'read', title: 'Read', value: fmt(read), change: formatChange(read, Math.max(read - 1, 0)), iconBg: '#4CAF7A' },
    { id: 'alerts', title: 'Alerts', value: fmt(alerts), change: formatChange(alerts, Math.max(alerts - 1, 0)), iconBg: '#EF8580' },
  ]
}
