import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Bell } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import DetailsModal from '../components/common/DetailsModal'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  NOTIFICATIONS_STORAGE_KEY,
  computeNotificationStats,
  initialNotifications,
} from '../data/notificationsData'

export default function Notifications() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, removeItem, setItems, showToast } =
    useLocalCollection(NOTIFICATIONS_STORAGE_KEY, initialNotifications)
  const [selected, setSelected] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computeNotificationStats(items), [items])

  const markAllRead = () => {
    setItems((prev) => prev.map((row) => ({ ...row, status: 'Read' })))
    showToast('All notifications marked as read')
  }

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Notifications
        </h1>
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          Mark all as read
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <MetricCard
            key={stat.id}
            {...stat}
            icon={<Bell size={16} strokeWidth={2} />}
          />
        ))}
      </div>

      <SectionList
        title="Notifications List"
        rows={items}
        search={search}
        searchKeys={['id', 'title', 'message', 'type', 'status']}
        filters={[
          { key: 'type', options: ['Type', 'Approval', 'Payment', 'Alert', 'Ticket', 'Hostel', 'Subscription'] },
          { key: 'status', options: ['Status', 'Unread', 'Read'] },
        ]}
        columns={[
          { key: 'id', label: 'ID', width: '0.9fr', strong: true },
          { key: 'title', label: 'Title', width: '1.4fr', strong: true },
          { key: 'type', label: 'Type', width: '0.9fr' },
          { key: 'date', label: 'Date', width: '1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
        onView={(row) => {
          setSelected(row)
          setDetailsOpen(true)
          if (row.status === 'Unread') {
            setItems((prev) =>
              prev.map((item) =>
                item.id === row.id ? { ...item, status: 'Read' } : item,
              ),
            )
          }
        }}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No notifications found"
      />

      <DetailsModal
        open={detailsOpen}
        title="Notification Details"
        subtitle={`ID: ${selected?.id || ''}`}
        status={selected?.status}
        fields={[
          { label: 'Title', value: selected?.title },
          { label: 'Type', value: selected?.type },
          { label: 'Date', value: selected?.date },
          { label: 'Status', value: selected?.status },
          { label: 'Message', value: selected?.message, full: true },
        ]}
        onClose={() => setDetailsOpen(false)}
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Notification?"
        description={`Delete notification ${selected?.id || ''} permanently?`}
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
