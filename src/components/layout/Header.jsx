import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, Search } from 'lucide-react'
import profileImg from '../../assets/profileImg.png'
import hostalMarkazLogo from '../../assets/hostalMarkazLogo.png'
import ConfirmModal from '../common/ConfirmModal'
import { PROFILE_STORAGE_KEY, defaultProfile } from '../../data/profileData'
import { APP_ROUTES } from '../../constants/navigation'
import { useAuth } from '../../context/AuthContext'

function readProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return defaultProfile
    return { ...defaultProfile, ...JSON.parse(raw) }
  } catch {
    return defaultProfile
  }
}

export default function Header({ search, onSearchChange, showMobileLogo = false }) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [profile, setProfile] = useState(readProfile)
  const [logoutOpen, setLogoutOpen] = useState(false)

  useEffect(() => {
    const syncProfile = () => setProfile(readProfile())
    window.addEventListener('hostel-markaz-profile-updated', syncProfile)
    window.addEventListener('storage', syncProfile)
    return () => {
      window.removeEventListener('hostel-markaz-profile-updated', syncProfile)
      window.removeEventListener('storage', syncProfile)
    }
  }, [])

  return (
    <>
      <header
        className={`flex items-center justify-end gap-[10px] bg-[#F3F4F6] ${
          showMobileLogo
            ? 'h-[56px] px-[12px]'
            : 'h-[78px] gap-[14px] px-[24px]'
        }`}
      >
        {showMobileLogo ? (
          <img
            src={hostalMarkazLogo}
            alt="Hostel Markaz"
            className="mr-auto h-[28px] w-auto max-w-[108px] shrink-0 object-contain object-left"
          />
        ) : null}

        <label
          className={`relative block min-w-0 ${
            showMobileLogo ? 'w-full max-w-[140px] sm:max-w-[180px]' : 'w-[240px] max-w-[36vw]'
          }`}
        >
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-[14px] -translate-y-1/2 text-[#9AA1B2]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search"
            className={`w-full rounded-full border-0 bg-white pr-[16px] pl-[40px] font-syne text-[13px] text-[#121212] shadow-[0_2px_10px_rgba(17,24,39,0.05)] outline-none placeholder:text-[#9AA1B2] focus:ring-2 focus:ring-[#1A2340]/15 ${
              showMobileLogo ? 'h-[38px]' : 'h-[42px]'
            }`}
          />
        </label>

        <Link
          to={APP_ROUTES.profile}
          title="Open profile"
          className={`flex items-center gap-[8px] rounded-full bg-white py-[4px] pr-[14px] pl-[4px] shadow-[0_2px_10px_rgba(17,24,39,0.05)] transition-opacity hover:opacity-90 ${
            showMobileLogo ? 'h-[38px] pr-[8px] sm:pr-[14px]' : 'h-[42px]'
          }`}
        >
          <img
            src={profileImg}
            alt={profile.name}
            className={`rounded-full object-cover ${
              showMobileLogo ? 'h-[30px] w-[30px]' : 'h-[35px] w-[35px]'
            }`}
          />
          <div
            className={`pr-[2px] font-syne leading-[1.15] ${
              showMobileLogo ? 'hidden min-[420px]:block' : ''
            }`}
          >
            <p className="text-[13px] font-semibold text-[#121212]">{profile.name}</p>
            <p className="text-[10px] text-[#8B92A5]">{profile.role}</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className={`inline-flex items-center justify-center gap-[6px] rounded-full border border-[#E6EAF0] bg-white font-syne text-[13px] font-semibold text-[#344054] shadow-[0_2px_10px_rgba(17,24,39,0.05)] transition-colors hover:border-[#F04438] hover:text-[#F04438] ${
            showMobileLogo ? 'h-[38px] px-[10px]' : 'h-[42px] px-[14px]'
          }`}
          aria-label="Logout"
        >
          <LogOut size={15} strokeWidth={1.9} />
          <span className={showMobileLogo ? 'hidden sm:inline' : ''}>Logout</span>
        </button>
      </header>

      <ConfirmModal
        open={logoutOpen}
        title="Logout?"
        description="Are you sure you want to logout?"
        confirmLabel="Logout"
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false)
          logout()
          navigate(APP_ROUTES.login, { replace: true })
        }}
      />
    </>
  )
}
