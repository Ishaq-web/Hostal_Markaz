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

export function computeNotificationStats(items = []) {
  const total = items.length
  const unread = items.filter((row) => row.status === 'Unread').length
  const read = items.filter((row) => row.status === 'Read').length
  const alerts = items.filter((row) => row.type === 'Alert').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    { id: 'total', title: 'Total Notifications', value: fmt(total), change: '+10%', iconBg: '#00265C' },
    { id: 'unread', title: 'Unread', value: fmt(unread), change: '+06%', iconBg: '#FF9800' },
    { id: 'read', title: 'Read', value: fmt(read), change: '+04%', iconBg: '#4CAF7A' },
    { id: 'alerts', title: 'Alerts', value: fmt(alerts), change: '+02%', iconBg: '#9783D2' },
  ]
}
