import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import hostalMarkazLogo from '../assets/hostalMarkazLogo.png'

export default function AdminLayout() {
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <img
        src={hostalMarkazLogo}
        alt="Hostel Markaz"
        className="fixed top-[12px] left-[12px] z-40 h-[32px] w-auto max-w-[120px] object-contain object-left sm:left-[16px] sm:h-[40px] sm:max-w-[160px] md:h-[48px] md:max-w-[200px]"
      />

      <Sidebar />

      <div className="ml-[80px] min-h-screen">
        <Header search={search} onSearchChange={setSearch} />
        <main className="px-[24px] pt-[6px] pb-[36px]">
          <Outlet context={{ search, setSearch }} />
        </main>
      </div>
    </div>
  )
}
