import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RecordFormModal from '../components/common/RecordFormModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { TICKETS_STORAGE_KEY, initialTickets } from '../data/ticketsData'
import { formatHostelDate } from '../data/hostelsData'
import { createSequentialId } from '../utils/localStore'
import { APP_ROUTES } from '../constants/navigation'

const TICKET_FIELDS = [
  { key: 'hostel', label: 'Hostel', required: true, placeholder: 'Sunrise Boys Hostel' },
  {
    key: 'priority',
    label: 'Priority',
    type: 'select',
    required: true,
    options: ['High', 'Medium', 'Low'],
    defaultValue: 'Medium',
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: ['Open', 'Pending', 'Resolved', 'Closed'],
    defaultValue: 'Open',
  },
  {
    key: 'subject',
    label: 'Subject',
    type: 'textarea',
    required: true,
    placeholder: 'Describe the issue',
    full: true,
  },
]

export default function TicketForm() {
  const navigate = useNavigate()
  const { items, toast, clearToast, addItem } = useLocalCollection(
    TICKETS_STORAGE_KEY,
    initialTickets,
  )
  const [submitting, setSubmitting] = useState(false)

  const handleCreate = async (payload) => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 180))
      addItem({
        id: createSequentialId('TKT', items),
        ...payload,
        date: formatHostelDate(new Date()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      navigate(APP_ROUTES.tickets)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <RecordFormModal
        asPage
        open
        title="Add Ticket"
        description="Create a support ticket for a hostel."
        fields={TICKET_FIELDS}
        submitLabel="Add Ticket"
        submitting={submitting}
        backTo={APP_ROUTES.tickets}
        onCancel={() => navigate(APP_ROUTES.tickets)}
        onSubmit={handleCreate}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
