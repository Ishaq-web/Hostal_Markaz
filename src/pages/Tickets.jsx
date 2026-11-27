import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Ticket } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import DetailsModal from '../components/common/DetailsModal'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  TICKETS_STORAGE_KEY,
  computeTicketStats,
  initialTickets,
} from '../data/ticketsData'

export default function Tickets() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, updateItem, removeItem } = useLocalCollection(
    TICKETS_STORAGE_KEY,
    initialTickets,
  )
  const [selected, setSelected] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computeTicketStats(items), [items])

  return (
    <>
      <h1 className="mb-[20px] font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
        Tickets
      </h1>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <MetricCard
            key={stat.id}
            {...stat}
            icon={<Ticket size={16} strokeWidth={2} />}
          />
        ))}
      </div>

      <SectionList
        title="Support Tickets"
        rows={items}
        search={search}
        searchKeys={['id', 'hostel', 'subject', 'priority', 'status']}
        filters={[
          { key: 'priority', options: ['Priority', 'High', 'Medium', 'Low'] },
          { key: 'status', options: ['Status', 'Open', 'Pending', 'Resolved', 'Closed'] },
        ]}
        columns={[
          { key: 'id', label: 'ID', width: '0.9fr', strong: true },
          { key: 'hostel', label: 'Hostel', width: '1.3fr', strong: true },
          { key: 'subject', label: 'Subject', width: '1.6fr' },
          { key: 'priority', label: 'Priority', width: '0.8fr' },
          { key: 'date', label: 'Date', width: '1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
        onView={(row) => {
          setSelected(row)
          setDetailsOpen(true)
        }}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No tickets found"
      />

      <DetailsModal
        open={detailsOpen}
        title="Ticket Details"
        subtitle={`ID: ${selected?.id || ''}`}
        status={selected?.status}
        fields={[
          { label: 'Hostel', value: selected?.hostel },
          { label: 'Priority', value: selected?.priority },
          { label: 'Date', value: selected?.date },
          { label: 'Status', value: selected?.status },
          { label: 'Subject', value: selected?.subject, full: true },
        ]}
        primaryLabel={
          selected?.status === 'Resolved' || selected?.status === 'Closed'
            ? 'Reopen Ticket'
            : 'Mark Resolved'
        }
        onPrimary={() => {
          if (!selected) return
          updateItem(selected.id, {
            status:
              selected.status === 'Resolved' || selected.status === 'Closed'
                ? 'Open'
                : 'Resolved',
          })
          setDetailsOpen(false)
        }}
        onClose={() => setDetailsOpen(false)}
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Ticket?"
        description={`Delete ticket ${selected?.id || ''} permanently?`}
        confirmLabel="Confirm Delete"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          if (!selected) return
          removeItem(selected.id)
          setDeleteOpen(false)
          setSelected(null)
        }}
      />

      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
