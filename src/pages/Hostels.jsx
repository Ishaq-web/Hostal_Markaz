import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import HostelStatCard from '../components/hostels/HostelStatCard'
import HostelsListTable from '../components/hostels/HostelsListTable'
import DeleteHostelModal from '../components/hostels/DeleteHostelModal'
import HostelToast from '../components/hostels/HostelToast'
import { useHostels } from '../context/HostelsContext'
import { APP_ROUTES } from '../constants/navigation'

export default function Hostels() {
  const { search = '' } = useOutletContext() || {}
  const { stats, toast, clearToast, deleteHostel, showToast } = useHostels()
  const [selectedHostel, setSelectedHostel] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleDeleteConfirm = async () => {
    if (!selectedHostel) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))
      deleteHostel(selectedHostel.id)
      setDeleteOpen(false)
      setSelectedHostel(null)
    } catch {
      showToast('Unable to delete hostel. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Hostels
        </h1>
        <Link
          to={APP_ROUTES.hostelNew}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Add new Hostel
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <HostelStatCard key={stat.id} {...stat} />
        ))}
      </div>

      <HostelsListTable
        search={search}
        onDelete={(hostel) => {
          setSelectedHostel(hostel)
          setDeleteOpen(true)
        }}
      />

      <DeleteHostelModal
        open={deleteOpen}
        hostel={selectedHostel}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setDeleteOpen(false)
        }}
        onConfirm={handleDeleteConfirm}
      />

      <HostelToast toast={toast} onClose={clearToast} />
    </>
  )
}
