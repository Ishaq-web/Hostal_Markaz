import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, Clock3, Star } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { useStoredCollection } from '../hooks/useStoredCollection'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  computeSubscriptionStats,
  initialSubscriptions,
} from '../data/subscriptionsData'
import { PLANS_STORAGE_KEY, initialPackages } from '../data/plansData'
import { APP_ROUTES } from '../constants/navigation'

export default function Subscriptions() {
  const { search = '' } = useOutletContext() || {}
  const packages = useStoredCollection(PLANS_STORAGE_KEY, initialPackages)
  const { items, toast, clearToast, removeItem } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const [selected, setSelected] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computeSubscriptionStats(items), [items])

  const planNames = useMemo(() => {
    const fromPackages = packages.map((pkg) => pkg.name).filter(Boolean)
    const fromSubs = items.map((row) => row.plan).filter(Boolean)
    return Array.from(new Set([...fromPackages, ...fromSubs, 'Basic', 'Standard', 'Premium']))
  }, [packages, items])

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Subscriptions
        </h1>
        <Link
          to={APP_ROUTES.subscriptionNew}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Add Subscription
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const iconMap = {
            total: <Star size={16} strokeWidth={2} />,
            active: <CheckCircle2 size={16} strokeWidth={2} />,
            expiring: <Clock3 size={16} strokeWidth={2} />,
            expired: <AlertTriangle size={16} strokeWidth={2} />,
          }
          return (
            <MetricCard
              key={stat.id}
              {...stat}
              icon={iconMap[stat.id] || <Star size={16} strokeWidth={2} />}
            />
          )
        })}
      </div>

      <SectionList
        title="Subscriptions List"
        rows={items}
        search={search}
        searchKeys={['id', 'hostel', 'plan', 'status']}
        filters={[
          { key: 'plan', options: ['Plan', ...planNames] },
          {
            key: 'status',
            options: ['Status', 'Active', 'Pending', 'Expiring', 'Expired', 'Cancelled'],
          },
        ]}
        columns={[
          { key: 'id', label: 'ID', width: '0.9fr', strong: true },
          { key: 'hostel', label: 'Hostel', width: '1.5fr', strong: true },
          { key: 'plan', label: 'Plan', width: '1.1fr' },
          { key: 'amount', label: 'Amount', width: '1fr' },
          { key: 'endDate', label: 'Ends On', width: '1.1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
        getViewHref={(row) => APP_ROUTES.subscriptionDetails(row.id)}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No subscriptions found"
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Subscription?"
        description={`Remove ${selected?.hostel || 'this'} subscription (${selected?.id || ''}) from the list?`}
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
