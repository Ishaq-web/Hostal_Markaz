import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { Bell } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  ADMIN_ALERTS_STORAGE_KEY,
  SEED_ADMIN_ALERTS,
} from '../data/adminAlerts'
import {
  formatDate,
  getAdminAlertStats,
  resolveAudienceLabel,
} from '../services/adminAlertService'
import { APP_ROUTES } from '../constants/navigation'

export default function AdminAlerts() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, removeItem } = useLocalCollection(
    ADMIN_ALERTS_STORAGE_KEY,
    SEED_ADMIN_ALERTS,
  )
  const [selected, setSelected] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const stats = useMemo(() => getAdminAlertStats(items), [items])

  const rows = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        audienceLabel: resolveAudienceLabel(item),
        dateLabel: formatDate(item.publishDate),
      })),
    [items],
  )

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            Admin Alerts
          </h1>
          <p className="mt-[10px] text-[13px] text-[#667085]">
            Send alerts to hostel admins — all admins or a specific hostel.
          </p>
        </div>
        <Link
          to={APP_ROUTES.adminAlertNew}
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] hover:bg-[#001F4D]"
        >
          + Create Alert
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Alerts"
          value={stats.total}
          change="+0%"
          icon={<Bell size={16} strokeWidth={2} />}
        />
        <MetricCard
          title="Published"
          value={stats.published}
          change="+0%"
          icon={<Bell size={16} strokeWidth={2} />}
        />
        <MetricCard
          title="Drafts"
          value={stats.drafts}
          change="+0%"
          icon={<Bell size={16} strokeWidth={2} />}
        />
        <MetricCard
          title="Urgent"
          value={stats.urgent}
          change="+0%"
          icon={<Bell size={16} strokeWidth={2} />}
        />
      </div>

      <SectionList
        title="Alerts List"
        rows={rows}
        search={search}
        searchKeys={['alertCode', 'title', 'message', 'category', 'audienceLabel', 'status', 'priority']}
        filters={[
          {
            key: 'category',
            options: [
              'Category',
              'Subscription Notice',
              'Payment Notice',
              'Policy Update',
              'System Alert',
              'Important Notice',
              'General Alert',
            ],
          },
          { key: 'status', options: ['Status', 'Draft', 'Published'] },
        ]}
        columns={[
          { key: 'alertCode', label: 'ID', width: '0.9fr', strong: true },
          { key: 'title', label: 'Title', width: '1.4fr', strong: true },
          { key: 'audienceLabel', label: 'Audience', width: '1.1fr' },
          { key: 'priority', label: 'Priority', width: '0.85fr', type: 'status' },
          { key: 'dateLabel', label: 'Date', width: '0.9fr' },
          { key: 'status', label: 'Status', width: '0.85fr', type: 'status' },
        ]}
        getViewHref={(row) => APP_ROUTES.adminAlertDetails(row.id)}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No alerts found"
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Alert?"
        description={`Delete "${selected?.title || ''}" permanently?`}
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
