export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid', path: '/dashboard' },
  { id: 'approvals', label: 'Approvals', icon: 'file', path: '/approvals' },
  { id: 'hostels', label: 'Hostels', icon: 'building', path: '/hostels' },
  { id: 'subscriptions', label: 'Subscriptions', icon: 'star', path: '/subscriptions' },
  { id: 'payments', label: 'Payments', icon: 'wallet', path: '/payments' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', path: '/notifications' },
  { id: 'tickets', label: 'Tickets', icon: 'ticket', path: '/tickets' },
  { id: 'profile', label: 'Profile', icon: 'user', path: '/profile' },
]

export const APP_ROUTES = {
  root: '/',
  login: '/login',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  dashboard: '/dashboard',
  approvals: '/approvals',
  approvalDetails: (id) => `/approvals/${id}`,
  documents: '/documents',
  hostels: '/hostels',
  subscriptions: '/subscriptions',
  payments: '/payments',
  notifications: '/notifications',
  tickets: '/tickets',
  profile: '/profile',
}
