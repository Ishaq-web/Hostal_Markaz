import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import profileImg from '../../assets/profileImg.png'
import { PROFILE_STORAGE_KEY, defaultProfile } from '../../data/profileData'

function readProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return defaultProfile
    return { ...defaultProfile, ...JSON.parse(raw) }
  } catch {
    return defaultProfile
  }
}

export default function Header({ search, onSearchChange }) {
  const [profile, setProfile] = useState(readProfile)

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
    <header className="sticky top-0 z-20 flex h-[78px] items-center justify-end gap-[14px] bg-[#F3F4F6] px-[24px]">
      <label className="relative block w-[240px] max-w-[36vw]">
        <Search
          size={15}
          className="pointer-events-none absolute top-1/2 left-[14px] -translate-y-1/2 text-[#9AA1B2]"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search"
          className="h-[42px] w-full rounded-full border-0 bg-white pr-[16px] pl-[40px] font-syne text-[13px] text-[#121212] shadow-[0_2px_10px_rgba(17,24,39,0.05)] outline-none placeholder:text-[#9AA1B2] focus:ring-2 focus:ring-[#1A2340]/15"
        />
      </label>

      <div className="flex h-[42px] items-center gap-[8px] rounded-full bg-white py-[4px] pr-[14px] pl-[4px] shadow-[0_2px_10px_rgba(17,24,39,0.05)]">
        <img
          src={profileImg}
          alt={profile.name}
          className="h-[35px] w-[35px] rounded-full object-cover"
        />
        <div className="pr-[2px] font-syne leading-[1.15]">
          <p className="text-[13px] font-semibold text-[#121212]">{profile.name}</p>
          <p className="text-[10px] text-[#8B92A5]">{profile.role}</p>
        </div>
      </div>
    </header>
  )
}
