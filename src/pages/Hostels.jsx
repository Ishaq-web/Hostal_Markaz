import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import HostelStatCard from '../components/hostels/HostelStatCard'
import HostelsListTable from '../components/hostels/HostelsListTable'
import HostelFormModal from '../components/hostels/HostelFormModal'
import HostelDetailsModal from '../components/hostels/HostelDetailsModal'
import DeleteHostelModal from '../components/hostels/DeleteHostelModal'
import HostelToast from '../components/hostels/HostelToast'
import { HostelsProvider, useHostels } from '../context/HostelsContext'

function HostelsContent() {
  const { search = '' } = useOutletContext() || {}
  const { stats, toast, clearToast, addHostel, updateHostel, deleteHostel, showToast } =
    useHostels()

  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState('add')
  const [selectedHostel, setSelectedHostel] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const openAddModal = () => {
    setFormMode('add')
    setSelectedHostel(null)
    setFormOpen(true)
  }

  const openEditModal = (hostel) => {
    setDetailsOpen(false)
    setFormMode('edit')
    setSelectedHostel(hostel)
    setFormOpen(true)
  }

  const handleFormSubmit = async (payload) => {
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 250))
      if (formMode === 'edit' && selectedHostel) {
        updateHostel(selectedHostel.id, payload)
      } else {
        addHostel(payload)
      }
      setFormOpen(false)
      setSelectedHostel(null)
    } catch {
      showToast('Unable to save hostel. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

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
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Add new Hostel
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <HostelStatCard key={stat.id} {...stat} />
        ))}
      </div>

      <HostelsListTable
        search={search}
        onView={(hostel) => {
          setSelectedHostel(hostel)
          setDetailsOpen(true)
        }}
        onDelete={(hostel) => {
          setSelectedHostel(hostel)
          setDeleteOpen(true)
        }}
      />

      <HostelFormModal
        open={formOpen}
        mode={formMode}
        initialValues={selectedHostel}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setFormOpen(false)
        }}
        onSubmit={handleFormSubmit}
      />

      <HostelDetailsModal
        open={detailsOpen}
        hostel={selectedHostel}
        onClose={() => setDetailsOpen(false)}
        onEdit={openEditModal}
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

export default function Hostels() {
  return (
    <HostelsProvider>
      <HostelsContent />
    </HostelsProvider>
  )
}
