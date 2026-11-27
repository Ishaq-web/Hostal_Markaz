export const TICKETS_STORAGE_KEY = 'hostel-markaz-tickets-v1'

export const initialTickets = [
  {
    id: 'TKT-5001',
    hostel: 'Sunrise Boys Hostel',
    subject: 'Unable to upload payment proof',
    priority: 'High',
    date: '08 Nov, 2026',
    status: 'Open',
  },
  {
    id: 'TKT-5002',
    hostel: 'City Inn Hostel',
    subject: 'Subscription not activating',
    priority: 'Medium',
    date: '08 Nov, 2026',
    status: 'Open',
  },
  {
    id: 'TKT-5003',
    hostel: 'Green View Hostel',
    subject: 'Need invoice copy',
    priority: 'Low',
    date: '07 Nov, 2026',
    status: 'Resolved',
  },
  {
    id: 'TKT-5004',
    hostel: 'Al-Noor Girls Hostel',
    subject: 'Wrong plan charged',
    priority: 'High',
    date: '07 Nov, 2026',
    status: 'Pending',
  },
  {
    id: 'TKT-5005',
    hostel: 'Pearl Girls Hostel',
    subject: 'Login issue for admin',
    priority: 'Medium',
    date: '06 Nov, 2026',
    status: 'Closed',
  },
  {
    id: 'TKT-5006',
    hostel: 'Horizon Student Lodge',
    subject: 'Request for plan upgrade help',
    priority: 'Low',
    date: '05 Nov, 2026',
    status: 'Open',
  },
  {
    id: 'TKT-5007',
    hostel: 'Maple Leaf Hostel',
    subject: 'Refund request clarification',
    priority: 'Medium',
    date: '04 Nov, 2026',
    status: 'Resolved',
  },
]

export function computeTicketStats(items = []) {
  const total = items.length
  const open = items.filter((row) => row.status === 'Open').length
  const pending = items.filter((row) => row.status === 'Pending').length
  const resolved = items.filter((row) => row.status === 'Resolved' || row.status === 'Closed').length
  const fmt = (n) => (n < 10 ? String(n).padStart(2, '0') : String(n))
  return [
    { id: 'total', title: 'Total Tickets', value: fmt(total), change: '+12%', iconBg: '#00265C' },
    { id: 'open', title: 'Open', value: fmt(open), change: '+07%', iconBg: '#FF9800' },
    { id: 'pending', title: 'Pending', value: fmt(pending), change: '+03%', iconBg: '#9783D2' },
    { id: 'resolved', title: 'Resolved', value: fmt(resolved), change: '+09%', iconBg: '#4CAF7A' },
  ]
}
