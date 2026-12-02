import totalHostalIcon from '../assets/totalHostalIcon.png'
import pendingApprovalIcon from '../assets/pendingApprovalIcon.png'
import totalPaymentIcon from '../assets/totalPaymentIcon.png'
import monthlyRevenueIcon from '../assets/monthlyRevenueIcon.png'
import totalSubscriptionIcon from '../assets/totalSubscriptionIcon.png'
import expiredIcon from '../assets/expiredIcon.png'
import expiringSoon from '../assets/expiringSoon.png'

/** Asset icons mapped by dashboard stat id */
export const STAT_ICON_IMAGES = {
  'total-hostels': totalHostalIcon,
  'active-hostels': totalHostalIcon,
  'total-subscriptions': totalSubscriptionIcon,
  'pending-approvals': pendingApprovalIcon,
  'total-payments': totalPaymentIcon,
  'monthly-revenue': monthlyRevenueIcon,
  expired: expiredIcon,
  'expiring-soon': expiringSoon,
  // inactive / new hostels use Lucide icons in HostelStatCard for clearer meaning
}
