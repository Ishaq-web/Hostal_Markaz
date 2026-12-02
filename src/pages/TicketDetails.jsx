import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DetailsModal from '../components/common/DetailsModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { TICKETS_STORAGE_KEY, initialTickets } from '../data/ticketsData'
import { APP_ROUTES } from '../constants/navigation'

export default function TicketDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, toast, clearToast, updateItem, getById } = useLocalCollection(
    TICKETS_STORAGE_KEY,
    initialTickets,
  )
  const ticket = useMemo(
    () => getById(id) || items.find((row) => row.id === id),
    [getById, items, id],
  )

  if (!ticket) {
    return (
      <DetailsModal
        asPage
        open
        title="Ticket Details"
        subtitle="Ticket not found"
        fields={[]}
        backTo={APP_ROUTES.tickets}
        onClose={() => navigate(APP_ROUTES.tickets)}
      />
    )
  }

  const resolved = ticket.status === 'Resolved' || ticket.status === 'Closed'

  return (
    <>
      <DetailsModal
        asPage
        open
        title="Ticket Details"
        subtitle={`ID: ${ticket.id}`}
        status={ticket.status}
        fields={[
          { label: 'Hostel', value: ticket.hostel },
          { label: 'Priority', value: ticket.priority },
          { label: 'Status', value: ticket.status },
          { label: 'Date', value: ticket.date },
          { label: 'Subject', value: ticket.subject, full: true },
        ]}
        primaryLabel={resolved ? 'Reopen Ticket' : 'Mark Resolved'}
        backTo={APP_ROUTES.tickets}
        onPrimary={() => {
          updateItem(ticket.id, { status: resolved ? 'Open' : 'Resolved' })
          navigate(APP_ROUTES.tickets)
        }}
        onClose={() => navigate(APP_ROUTES.tickets)}
      />
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
