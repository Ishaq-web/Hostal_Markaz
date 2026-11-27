import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../../constants/navigation'
import dashboardIcon from '../../assets/DashboardIcon.png'
import approvalSectionIcon from '../../assets/ApprovalSectionIcon.png'
import totalHostalIcon from '../../assets/totalHostalIcon.png'
import totalSubscriptionIcon from '../../assets/totalSubscriptionIcon.png'
import totalPaymentIcon from '../../assets/totalPaymentIcon.png'
import notificationIcon from '../../assets/notificationIcon.png'
import ticketIcon from '../../assets/ticket.png'
import userIcon from '../../assets/userIcon.png'

const imageIconMap = {
  grid: dashboardIcon,
  file: approvalSectionIcon,
  building: totalHostalIcon,
  star: totalSubscriptionIcon,
  wallet: totalPaymentIcon,
  bell: notificationIcon,
  ticket: ticketIcon,
  user: userIcon,
}

function SidebarImageIcon({ src, isActive }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-[18px] w-[18px] transition-colors ${
        isActive ? 'bg-white' : 'bg-[#121212] group-hover:bg-white'
      }`}
      style={{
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

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 z-30 flex h-screen w-[80px] flex-col items-center bg-[#F3F4F6] px-[12px] pt-[100px] pb-[20px]">
      <nav className="flex w-full flex-1 flex-col items-center justify-between py-[8px]">
        {NAV_ITEMS.map((item) => {
          const imageSrc = imageIconMap[item.icon]

          return (
            <NavLink
              key={item.id}
              to={item.path}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) =>
                `group flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[99px] transition-all ${
                  isActive
                    ? 'bg-[#00265C] text-white shadow-[0_8px_18px_rgba(0,38,92,0.28)]'
                    : 'bg-[#FFFFFF] text-[#9AA1B2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:bg-[#00265C] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <SidebarImageIcon src={imageSrc} isActive={isActive} />
              )}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
