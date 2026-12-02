import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Clock3, Wallet } from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import SectionList from '../components/common/SectionList'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  PAYMENTS_STORAGE_KEY,
  computePaymentStats,
  initialPayments,
} from '../data/paymentsData'
import { APP_ROUTES } from '../constants/navigation'

export default function Payments() {
  const { search = '' } = useOutletContext() || {}
  const { items, toast, clearToast, removeItem } = useLocalCollection(
    PAYMENTS_STORAGE_KEY,
    initialPayments,
  )
  const [selected, setSelected] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const stats = useMemo(() => computePaymentStats(items), [items])

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Payments
        </h1>
        <Link
          to={APP_ROUTES.paymentNew}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Add Payment
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const iconMap = {
            total: <Wallet size={16} strokeWidth={2} />,
            paid: <CheckCircle2 size={16} strokeWidth={2} />,
            pending: <Clock3 size={16} strokeWidth={2} />,
            failed: <AlertCircle size={16} strokeWidth={2} />,
          }
          return (
            <MetricCard
              key={stat.id}
              {...stat}
              icon={iconMap[stat.id] || <Wallet size={16} strokeWidth={2} />}
            />
          )
        })}
      </div>

      <SectionList
        title="Payments List"
        rows={items}
        search={search}
        searchKeys={['id', 'hostel', 'method', 'amount', 'status']}
        filters={[
          { key: 'method', options: ['Method', 'Bank Transfer', 'JazzCash', 'EasyPaisa', 'Card'] },
          { key: 'status', options: ['Status', 'Paid', 'Pending', 'Failed'] },
        ]}
        columns={[
          { key: 'id', label: 'ID', width: '0.9fr', strong: true },
          { key: 'hostel', label: 'Hostel', width: '1.5fr', strong: true },
          { key: 'method', label: 'Method', width: '1.1fr' },
          { key: 'amount', label: 'Amount', width: '1fr' },
          { key: 'date', label: 'Date', width: '1.1fr' },
          { key: 'status', label: 'Status', width: '0.9fr', type: 'status' },
        ]}
        getViewHref={(row) => APP_ROUTES.paymentDetails(row.id)}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        emptyText="No payments found"
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Payment?"
        description={`Delete payment ${selected?.id || ''} for ${selected?.hostel || 'this hostel'}?`}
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
