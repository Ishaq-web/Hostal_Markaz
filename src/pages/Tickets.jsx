import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { CheckCircle2, Clock3, Inbox, Ticket } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  TICKETS_STORAGE_KEY,
  computeTicketStats,
  initialTickets,
} from '../data/ticketsData'
import { APP_ROUTES } from '../constants/navigation'

export default function Tickets() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, removeItem } = useLocalCollection(
    TICKETS_STORAGE_KEY,
    initialTickets,
  )
  const [selected, setSelected] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computeTicketStats(items), [items])

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Tickets
        </h1>
        <Link
          to={APP_ROUTES.ticketNew}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Add Ticket
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const iconMap = {
            total: <Ticket size={16} strokeWidth={2} />,
            open: <Inbox size={16} strokeWidth={2} />,
            pending: <Clock3 size={16} strokeWidth={2} />,
            resolved: <CheckCircle2 size={16} strokeWidth={2} />,
          }
          return (
            <MetricCard
              key={stat.id}
              {...stat}
              icon={iconMap[stat.id] || <Ticket size={16} strokeWidth={2} />}
            />
          )
        })}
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
        getViewHref={(row) => APP_ROUTES.ticketDetails(row.id)}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No tickets found"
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
