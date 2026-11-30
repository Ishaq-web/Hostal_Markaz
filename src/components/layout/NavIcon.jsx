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
  star: totalSubscriptionIcon,
  wallet: totalPaymentIcon,
  bell: notificationIcon,
  ticket: ticketIcon,
  user: userIcon,
}

export default function NavIcon({ icon, isActive, size = 18 }) {
  const src = imageIconMap[icon]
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
