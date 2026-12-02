import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import {
  Boxes,
  Building2,
  CheckCircle2,
  CircleOff,
  Wallet,
} from 'lucide-react'
import MetricCard from '../components/common/MetricCard'
import ConfirmModal from '../components/common/ConfirmModal'
import AppToast from '../components/common/AppToast'
import PackagesTable from '../components/plans/PackagesTable'
import AssignPackageModal from '../components/plans/AssignPackageModal'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { useHostels } from '../context/HostelsContext'
import {
  PLANS_STORAGE_KEY,
  computePackageStats,
  formatCurrency,
  formatDurationLabel,
  getSubscriptionStatus,
  initialPackages,
} from '../data/plansData'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  initialSubscriptions,
} from '../data/subscriptionsData'
import {
  HOSTELS_STORAGE_KEY,
  formatHostelDate,
  initialHostelsList,
  normalizeHostel,
} from '../data/hostelsData'
import { createSequentialId, readCollection, writeCollection } from '../utils/localStore'
import { APP_ROUTES } from '../constants/navigation'

function buildSubscriptionPayload({
  existing,
  hostel,
  pkg,
  startDate,
  endDate,
  paymentStatus = 'Paid',
}) {
  const start = startDate instanceof Date ? startDate : new Date(startDate)
  const end = endDate instanceof Date ? endDate : new Date(endDate)
  const status = getSubscriptionStatus(
    formatHostelDate(start),
    formatHostelDate(end),
    'Active',
  )

  return {
    ...(existing || {}),
    id: existing?.id || '',
    hostelId: hostel.id,
    hostel: hostel.hostel,
    packageId: pkg.id,
    plan: pkg.name,
    amount: formatCurrency(pkg.finalPrice, pkg.currency),
    duration: formatDurationLabel(pkg),
    startDate: formatHostelDate(start),
    endDate: formatHostelDate(end),
    status,
    paymentStatus,
    updatedAt: new Date().toISOString(),
    createdAt: existing?.createdAt || new Date().toISOString(),
  }
}

export default function Plans() {
  const { search = '' } = useOutletContext() || {}
  const { hostels } = useHostels()
  const {
    items: packages,
    toast,
    clearToast,
    showToast,
    updateItem,
    removeItem,
  } = useLocalCollection(PLANS_STORAGE_KEY, initialPackages)

  const { items: subscriptions, setItems: setSubscriptions } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )

  const [selected, setSelected] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [assignPackage, setAssignPackage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const stats = useMemo(
    () => computePackageStats(packages, subscriptions),
    [packages, subscriptions],
  )

  const syncHostelSubscription = (hostel, pkg, subscription, extra = {}) => {
    if (!hostel?.id) return
    const all = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
    const next = all.map((row) =>
      row.id === hostel.id
        ? normalizeHostel(
            {
              ...row,
              plan: pkg?.name ?? row.plan,
              packageId: pkg?.id ?? row.packageId,
              subscriptionId: subscription?.id ?? row.subscriptionId,
              subscriptionStart: subscription?.startDate ?? row.subscriptionStart,
              subscriptionEnd: subscription?.endDate ?? row.subscriptionEnd,
              subscriptionStatus: subscription?.status ?? row.subscriptionStatus,
              ...extra,
              updatedAt: new Date().toISOString(),
            },
            all,
          )
        : row,
    )
    writeCollection(HOSTELS_STORAGE_KEY, next)
  }

  const persistSubscriptions = (next) => {
    setSubscriptions(next)
    writeCollection(SUBSCRIPTIONS_STORAGE_KEY, next)
  }

  const handleToggleStatus = (pkg) => {
    updateItem(pkg.id, {
      status: pkg.status === 'Active' ? 'Inactive' : 'Active',
    })
  }

  const handleAssign = async ({ pkg, hostels: selectedHostels, startDate, endDate }) => {
    if (submitting) return
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))
      let nextSubs = [...subscriptions]

      selectedHostels.forEach((hostel) => {
        const existingIndex = nextSubs.findIndex(
          (row) =>
            row.hostelId === hostel.id &&
            ['Active', 'Pending', 'Expiring'].includes(row.status),
        )
        const existing = existingIndex >= 0 ? nextSubs[existingIndex] : null
        const payload = buildSubscriptionPayload({
          existing,
          hostel,
          pkg,
          startDate,
          endDate,
        })

        if (existing) {
          nextSubs[existingIndex] = { ...payload, id: existing.id }
          syncHostelSubscription(hostel, pkg, nextSubs[existingIndex])
        } else {
          const created = {
            ...payload,
            id: createSequentialId('SUB', nextSubs),
          }
          nextSubs = [created, ...nextSubs]
          syncHostelSubscription(hostel, pkg, created)
        }
      })

      persistSubscriptions(nextSubs)
      showToast(
        selectedHostels.length === 1
          ? 'Package assigned successfully'
          : `Package assigned to ${selectedHostels.length} hostels`,
      )
      setAssignOpen(false)
      setAssignPackage(null)
    } finally {
      setSubmitting(false)
    }
  }

  const iconMap = {
    total: <Boxes size={16} strokeWidth={2} />,
    active: <CheckCircle2 size={16} strokeWidth={2} />,
    inactive: <CircleOff size={16} strokeWidth={2} />,
    assigned: <Building2 size={16} strokeWidth={2} />,
    mrr: <Wallet size={16} strokeWidth={2} />,
  }

  return (
    <>
      <div className="mb-[20px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
          Plans & Packages
        </h1>
        <Link
          to={APP_ROUTES.packageNew}
          className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[18px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
        >
          + Create New Package
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <MetricCard
            key={stat.id}
            {...stat}
            icon={iconMap[stat.id] || <Boxes size={16} strokeWidth={2} />}
          />
        ))}
      </div>

      <PackagesTable
        packages={packages}
        subscriptions={subscriptions}
        search={search}
        onDelete={(row) => {
          setSelected(row)
          setDeleteOpen(true)
        }}
        onToggleStatus={handleToggleStatus}
        onAssign={(row) => {
          setAssignPackage(row)
          setAssignOpen(true)
        }}
      />

      <AssignPackageModal
        open={assignOpen}
        packages={packages}
        hostels={hostels}
        initialPackage={assignPackage}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setAssignOpen(false)
          setAssignPackage(null)
        }}
        onConfirm={handleAssign}
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete Package?"
        description={`Remove ${selected?.name || 'this package'} (${selected?.id || ''}) permanently? Hostels already assigned will keep their current subscription until changed.`}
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
