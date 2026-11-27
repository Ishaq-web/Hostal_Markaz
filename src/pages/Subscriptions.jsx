import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Star } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import DetailsModal from '../components/common/DetailsModal'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  computeSubscriptionStats,
  initialSubscriptions,
} from '../data/subscriptionsData'

export default function Subscriptions() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, updateItem, removeItem } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const [selected, setSelected] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computeSubscriptionStats(items), [items])

  return (
    <>
      <h1 className="mb-[20px] font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
        Subscriptions
      </h1>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <MetricCard
            key={stat.id}
            {...stat}
            icon={<Star size={16} strokeWidth={2} />}
          />
        ))}
      </div>

      <SectionList
        title="Subscriptions List"
        rows={items}
        search={search}
        searchKeys={['id', 'hostel', 'plan', 'status']}
        filters={[
          { key: 'plan', options: ['Plan', 'Basic', 'Standard', 'Premium'] },
          { key: 'status', options: ['Status', 'Active', 'Pending', 'Expiring', 'Expired'] },
        ]}
        columns={[
          { key: 'id', label: 'ID', width: '0.9fr', strong: true },
          { key: 'hostel', label: 'Hostel', width: '1.5fr', strong: true },
          { key: 'plan', label: 'Plan', width: '0.9fr' },
          { key: 'amount', label: 'Amount', width: '1fr' },
          { key: 'endDate', label: 'Ends On', width: '1.1fr' },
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
        emptyText="No subscriptions found"
      />

      <DetailsModal
        open={detailsOpen}
        title="Subscription Details"
        subtitle={`ID: ${selected?.id || ''}`}
        status={selected?.status}
        fields={[
          { label: 'Hostel', value: selected?.hostel },
          { label: 'Plan', value: selected?.plan },
          { label: 'Amount', value: selected?.amount },
          { label: 'Start Date', value: selected?.startDate },
          { label: 'End Date', value: selected?.endDate },
          { label: 'Status', value: selected?.status },
        ]}
        primaryLabel={selected?.status === 'Active' ? 'Mark Expiring' : 'Activate Plan'}
        onPrimary={() => {
          if (!selected) return
          updateItem(selected.id, {
            status: selected.status === 'Active' ? 'Expiring' : 'Active',
          })
          setDetailsOpen(false)
        }}
        onClose={() => setDetailsOpen(false)}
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
