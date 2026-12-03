import { Megaphone, Package } from 'lucide-react'
import dashboardIcon from '../../assets/DashboardIcon.png'
import approvalSectionIcon from '../../assets/ApprovalSectionIcon.png'
import totalHostalIcon from '../../assets/totalHostalIcon.png'
import totalSubscriptionIcon from '../../assets/totalSubscriptionIcon.png'
import totalPaymentIcon from '../../assets/totalPaymentIcon.png'
import notificationIcon from '../../assets/notificationIcon.png'
import ticketIcon from '../../assets/ticket.png'
import userIcon from '../../assets/userIcon.png'

export const imageIconMap = {
  grid: dashboardIcon,
  file: approvalSectionIcon,
  building: totalHostalIcon,
  package: totalSubscriptionIcon,
  star: totalSubscriptionIcon,
  wallet: totalPaymentIcon,
  bell: notificationIcon,
  ticket: ticketIcon,
  user: userIcon,
}

const lucideIconMap = {
  package: Package,
  alert: Megaphone,
}

export default function NavIcon({ icon, isActive, size = 18 }) {
  const src = imageIconMap[icon]
  const LucideIcon = lucideIconMap[icon]

  if (LucideIcon) {
    return (
      <LucideIcon
        aria-hidden="true"
        size={size}
        strokeWidth={1.8}
        className={`transition-colors ${
          isActive ? 'text-white' : 'text-[#121212] group-hover:text-white'
        }`}
      />
    )
  }

  if (!src) return null

  return (
    <span
      aria-hidden="true"
      className={`block transition-colors ${
        isActive ? 'bg-white' : 'bg-[#121212] group-hover:bg-white'
      }`}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url(${src})`,
        WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskImage: `url(${src})`,
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
      }}
    />
  )
}
