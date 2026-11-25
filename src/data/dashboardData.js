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
    iconBg: '#FF9800',
    icon: 'home',
    bars: [20, 34, 26, 42, 36],
    barColor: '#FF9800',
  },
  {
    id: 'total-subscriptions',
    title: 'Total Subscriptions',
    value: '188',
    change: '+13%',
    iconBg: '#4CAF7A',
    icon: 'star',
    bars: [16, 28, 22, 38, 32],
    barColor: '#4CAF7A',
  },
  {
    id: 'pending-approvals',
    title: 'Pending Approvals',
    value: '24',
    change: '+14%',
    iconBg: '#9783D2',
    icon: 'file',
    bars: [14, 26, 20, 36, 30],
    barColor: '#9783D2',
  },
  {
    id: 'total-payments',
    title: 'Total Payments',
    value: '$22.8k',
    change: '+11%',
    iconBg: '#EF8580',
    icon: 'wallet',
    bars: [18, 30, 24, 40, 34],
    barColor: '#EF8580',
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
    iconBg: '#E6BC60',
    icon: 'clock',
    bars: [14, 26, 20, 36, 30],
    barColor: '#E6BC60',
  },
  {
    id: 'expiring-soon',
    title: 'Expiring Soon',
    value: '04',
    change: '+14%',
    iconBg: '#D994AD',
    icon: 'hourglass',
    bars: [12, 24, 18, 34, 28],
    barColor: '#D994AD',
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
