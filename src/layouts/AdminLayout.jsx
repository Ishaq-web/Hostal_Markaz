import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import MobileNav from '../components/layout/MobileNav'
import hostalMarkazLogo from '../assets/hostalMarkazLogo.png'

export default function AdminLayout() {
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F4F6]">
      <img
        src={hostalMarkazLogo}
        alt="Hostel Markaz"
        className="fixed top-[12px] left-[16px] z-40 hidden h-[48px] w-auto max-w-[200px] object-contain object-left md:block"
      />

      <Sidebar />

      <div className="min-h-screen md:ml-[80px]">
        {/* Mobile top shell: logo + header + nav */}
        <div className="sticky top-0 z-40 bg-[#F3F4F6] md:hidden">
          <Header
            search={search}
            onSearchChange={setSearch}
            showMobileLogo
          />
          <MobileNav />
        </div>

        {/* Desktop header (unchanged behavior) */}
        <div className="hidden md:block">
          <Header search={search} onSearchChange={setSearch} />
        </div>

        <main className="px-[16px] pt-[10px] pb-[28px] sm:px-[20px] md:px-[24px] md:pt-[6px] md:pb-[36px]">
          <Outlet context={{ search, setSearch }} />
        </main>
      </div>
    </div>
  )
}
