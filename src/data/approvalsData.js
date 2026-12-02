import { readCollection } from '../utils/localStore'

export const APPROVALS_STORAGE_KEY = 'hostel-markaz-approvals-v1'

export const approvalStats = [
  {
    id: 'total-requests',
    title: 'Total Requests',
    value: '302',
    change: '+11%',
    iconBg: '#00265C',
    icon: 'file',
  },
  {
    id: 'pending-requests',
    title: 'Pending Requests',
    value: '24',
    change: '+08%',
    iconBg: '#FF9800',
    icon: 'clock',
  },
  {
    id: 'approved-requests',
    title: 'Approved Requests',
    value: '256',
    change: '+13%',
    iconBg: '#4CAF7A',
    icon: 'check',
  },
  {
    id: 'rejected-requests',
    title: 'Rejected Requests',
    value: '22',
    change: '+14%',
    iconBg: '#EF8580',
    icon: 'x',
  },
]

const PLAN_AMOUNTS = {
  Basic: 'PKR 2,000',
  Standard: 'PKR 3,500',
  Premium: 'PKR 5,000',
}

export const approvalRequests = [
  {
    id: 'REQ-1028',
    hostel: 'Sunrise Boys Hostel',
    owner: 'Ahmad Khan',
    city: 'Peshawar',
    email: 'owner@example.com',
    plan: 'Premium',
    duration: 'Monthly',
    amount: 'PKR 5,000',
    date: '08 Nov, 2026',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287621',
    paymentDate: '08 Nov, 2026',
    accountName: 'Ahmad Khan',
    paymentStatus: 'Pending',
  },
  {
    id: 'REQ-1027',
    hostel: 'City Nest Hostel',
    owner: 'Sara Ali',
    city: 'Islamabad',
    email: 'sara@example.com',
    plan: 'Basic',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Basic,
    date: '08 Nov, 2026',
    status: 'Approved',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287620',
    paymentDate: '08 Nov, 2026',
    accountName: 'Sara Ali',
    paymentStatus: 'Paid',
  },
  {
    id: 'REQ-1026',
    hostel: 'Green Valley Hostel',
    owner: 'Usman Raza',
    city: 'Lahore',
    email: 'usman@example.com',
    plan: 'Premium',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Premium,
    date: '07 Nov, 2026',
    status: 'Rejected',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287619',
    paymentDate: '07 Nov, 2026',
    accountName: 'Usman Raza',
    paymentStatus: 'Rejected',
  },
  {
    id: 'REQ-1025',
    hostel: 'Mountain View Hostel',
    owner: 'Hassan Malik',
    city: 'Karachi',
    email: 'hassan@example.com',
    plan: 'Standard',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Standard,
    date: '07 Nov, 2026',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287618',
    paymentDate: '07 Nov, 2026',
    accountName: 'Hassan Malik',
    paymentStatus: 'Pending',
  },
  {
    id: 'REQ-1024',
    hostel: 'River Side Hostel',
    owner: 'Nadia Shah',
    city: 'Peshawar',
    email: 'nadia@example.com',
    plan: 'Basic',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Basic,
    date: '06 Nov, 2026',
    status: 'Approved',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287617',
    paymentDate: '06 Nov, 2026',
    accountName: 'Nadia Shah',
    paymentStatus: 'Paid',
  },
  {
    id: 'REQ-1023',
    hostel: 'Pearl Girls Hostel',
    owner: 'Ayesha Noor',
    city: 'Islamabad',
    email: 'ayesha@example.com',
    plan: 'Premium',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Premium,
    date: '06 Nov, 2026',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287616',
    paymentDate: '06 Nov, 2026',
    accountName: 'Ayesha Noor',
    paymentStatus: 'Pending',
  },
  {
    id: 'REQ-1022',
    hostel: 'Horizon Student Lodge',
    owner: 'Bilal Ahmed',
    city: 'Lahore',
    email: 'bilal@example.com',
    plan: 'Standard',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Standard,
    date: '05 Nov, 2026',
    status: 'Approved',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287615',
    paymentDate: '05 Nov, 2026',
    accountName: 'Bilal Ahmed',
    paymentStatus: 'Paid',
  },
  {
    id: 'REQ-1021',
    hostel: 'Campus Care Hostel',
    owner: 'Imran Qureshi',
    city: 'Faisalabad',
    email: 'imran@example.com',
    plan: 'Basic',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Basic,
    date: '05 Nov, 2026',
    status: 'Rejected',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287614',
    paymentDate: '05 Nov, 2026',
    accountName: 'Imran Qureshi',
    paymentStatus: 'Rejected',
  },
  {
    id: 'REQ-1020',
    hostel: 'Blue Sky Hostel',
    owner: 'Fatima Zahra',
    city: 'Multan',
    email: 'fatima@example.com',
    plan: 'Premium',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Premium,
    date: '04 Nov, 2026',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287613',
    paymentDate: '04 Nov, 2026',
    accountName: 'Fatima Zahra',
    paymentStatus: 'Pending',
  },
  {
    id: 'REQ-1019',
    hostel: 'Maple Leaf Hostel',
    owner: 'Omar Farooq',
    city: 'Rawalpindi',
    email: 'omar@example.com',
    plan: 'Standard',
    duration: 'Monthly',
    amount: PLAN_AMOUNTS.Standard,
    date: '04 Nov, 2026',
    status: 'Approved',
    paymentMethod: 'Bank Transfer',
    paymentId: 'TXN-287612',
    paymentDate: '04 Nov, 2026',
    accountName: 'Omar Farooq',
    paymentStatus: 'Paid',
  },
]

function formatCount(value) {
  return value < 10 ? String(value).padStart(2, '0') : String(value)
}

function percentChange(current, previous) {
  if (!previous) return current > 0 ? '+100%' : '+00%'
  const delta = Math.round(((current - previous) / previous) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function computeApprovalStats(requests = []) {
  const total = requests.length
  const pending = requests.filter((row) => row.status === 'Pending').length
  const approved = requests.filter((row) => row.status === 'Approved').length
  const rejected = requests.filter((row) => row.status === 'Rejected').length

  return [
    {
      id: 'total-requests',
      title: 'Total Requests',
      value: formatCount(total),
      change: percentChange(total, Math.max(total - 2, 0)),
      iconBg: '#00265C',
      icon: 'file',
    },
    {
      id: 'pending-requests',
      title: 'Pending Requests',
      value: formatCount(pending),
      change: percentChange(pending, Math.max(pending - 1, 0)),
      iconBg: '#FF9800',
      icon: 'clock',
    },
    {
      id: 'approved-requests',
      title: 'Approved Requests',
      value: formatCount(approved),
      change: percentChange(approved, Math.max(approved - 1, 0)),
      iconBg: '#4CAF7A',
      icon: 'check',
    },
    {
      id: 'rejected-requests',
      title: 'Rejected Requests',
      value: formatCount(rejected),
      change: percentChange(rejected, Math.max(rejected - 1, 0)),
      iconBg: '#EF8580',
      icon: 'x',
    },
  ]
}

export function getStoredApprovals() {
  return readCollection(APPROVALS_STORAGE_KEY, approvalRequests)
}

export function getApprovalRequestById(id) {
  if (!id) return null
  const normalized = decodeURIComponent(id).replace(/^#/, '')
  return getStoredApprovals().find((row) => row.id === normalized) || null
}

export const DATE_FILTERS = ['Date', 'Today', 'This Week', 'This Month']
export const PLAN_FILTERS = ['Plan', 'Basic', 'Standard', 'Premium']
export const STATUS_FILTERS = ['Status', 'Pending', 'Approved', 'Rejected']

export const PAGE_SIZE = 7
