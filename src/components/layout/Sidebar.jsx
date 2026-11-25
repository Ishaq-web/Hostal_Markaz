import { NavLink } from 'react-router-dom'
import {
  FileText,
  Building2,
  Star,
  Wallet,
  Bell,
  Ticket,
  UserRound,
} from 'lucide-react'
import { NAV_ITEMS } from '../../constants/navigation'
import dashboardIcon from '../../assets/DashboardIcon.png'

const lucideIconMap = {
  file: FileText,
  building: Building2,
  star: Star,
  wallet: Wallet,
  bell: Bell,
  ticket: Ticket,
  user: UserRound,
}

const imageIconMap = {
  grid: dashboardIcon,
}

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 z-30 flex h-screen w-[80px] flex-col items-center bg-[#F3F4F6] px-[12px] pt-[100px] pb-[20px]">
      <nav className="flex w-full flex-1 flex-col items-center justify-between py-[8px]">
        {NAV_ITEMS.map((item) => {
          const LucideIcon = lucideIconMap[item.icon]
          const imageSrc = imageIconMap[item.icon]

          return (
            <NavLink
              key={item.id}
              to={item.path}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) =>
                `flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[99px] transition-all ${
                  isActive
                    ? 'bg-[#1A2340] text-white shadow-[0_8px_18px_rgba(26,35,64,0.28)]'
                    : 'bg-[#FFFFFF] text-[#9AA1B2] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:text-[#1A2340]'
                }`
              }
            >
              {({ isActive }) =>
                imageSrc ? (
                  <img
                    src={imageSrc}
                    alt=""
                    className={`h-[18px] w-[18px] object-contain ${
                      isActive ? 'brightness-0 invert' : 'opacity-70'
                    }`}
                  />
                ) : (
                  <LucideIcon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
                )
              }
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
