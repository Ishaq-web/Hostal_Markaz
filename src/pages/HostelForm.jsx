import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import HostelFormModal from '../components/hostels/HostelFormModal'
import HostelToast from '../components/hostels/HostelToast'
import { useHostels } from '../context/HostelsContext'
import { APP_ROUTES } from '../constants/navigation'

export default function HostelForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hostels, toast, clearToast, addHostel, updateHostel, showToast } = useHostels()
  const [submitting, setSubmitting] = useState(false)
  const mode = id ? 'edit' : 'add'
  const hostel = useMemo(
    () => (id ? hostels.find((row) => row.id === id) || null : null),
    [hostels, id],
  )

  if (mode === 'edit' && !hostel) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[40px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <p className="text-[15px] font-medium text-[#121212]">Hostel not found</p>
        <button
          type="button"
          onClick={() => navigate(APP_ROUTES.hostels)}
          className="mt-[16px] rounded-full bg-[#00265C] px-[18px] py-[10px] text-[13px] font-semibold text-white"
        >
          Back to Hostels
        </button>
      </div>
    )
  }

  const handleSubmit = async (payload) => {
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 250))
      if (mode === 'edit') {
        updateHostel(hostel.id, payload)
        navigate(APP_ROUTES.hostelDetails(hostel.id))
      } else {
        const created = addHostel(payload)
        navigate(created?.id ? APP_ROUTES.hostelDetails(created.id) : APP_ROUTES.hostels)
      }
    } catch {
      showToast('Unable to save hostel. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <HostelFormModal
        asPage
        open
        mode={mode}
        initialValues={hostel}
        submitting={submitting}
        backTo={mode === 'edit' ? APP_ROUTES.hostelDetails(id) : APP_ROUTES.hostels}
        onCancel={() =>
          navigate(mode === 'edit' ? APP_ROUTES.hostelDetails(id) : APP_ROUTES.hostels)
        }
        onSubmit={handleSubmit}
      />
      <HostelToast toast={toast} onClose={clearToast} />
    </>
  )
}
