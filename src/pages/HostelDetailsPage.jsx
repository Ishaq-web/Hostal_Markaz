import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ManageSubscriptionModal from '../components/plans/ManageSubscriptionModal'
import AssignPackageModal from '../components/plans/AssignPackageModal'
import HostelToast from '../components/hostels/HostelToast'
import { useHostels } from '../context/HostelsContext'
import { useStoredCollection } from '../hooks/useStoredCollection'
import { useLocalCollection } from '../hooks/useLocalCollection'
import {
  PLANS_STORAGE_KEY,
  addDurationToDate,
  formatCurrency,
  formatDurationLabel,
  getSubscriptionStatus,
  initialPackages,
} from '../data/plansData'
import {
  SUBSCRIPTIONS_STORAGE_KEY,
  findSubscriptionForHostel,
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
import PageBackHeader from '../components/common/PageBackHeader'
import StatusBadge from '../components/common/StatusBadge'

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

export default function HostelDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hostels, toast, clearToast, showToast } = useHostels()
  const packages = useStoredCollection(PLANS_STORAGE_KEY, initialPackages)
  const { items: subscriptions, setItems: setSubscriptions } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const hostel = useMemo(() => hostels.find((row) => row.id === id) || null, [hostels, id])
  const subscription = useMemo(
    () => findSubscriptionForHostel(subscriptions, hostel),
    [subscriptions, hostel],
  )
  const [manageOpen, setManageOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const persistSubscriptions = (next) => {
    setSubscriptions(next)
    writeCollection(SUBSCRIPTIONS_STORAGE_KEY, next)
  }

  const syncHostelSubscription = (target, pkg, sub, extra = {}) => {
    if (!target?.id) return
    const all = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
    const next = all.map((row) =>
      row.id === target.id
        ? normalizeHostel(
            {
              ...row,
              plan: pkg?.name ?? row.plan,
              packageId: pkg?.id ?? row.packageId,
              subscriptionId: sub?.id ?? row.subscriptionId,
              subscriptionStart: sub?.startDate ?? row.subscriptionStart,
              subscriptionEnd: sub?.endDate ?? row.subscriptionEnd,
              subscriptionStatus: sub?.status ?? row.subscriptionStatus,
              ...extra,
              updatedAt: new Date().toISOString(),
            },
            all,
          )
        : row,
    )
    writeCollection(HOSTELS_STORAGE_KEY, next)
  }

  const buildPayload = ({ existing, hostel: h, pkg, startDate, endDate }) => {
    const start = startDate instanceof Date ? startDate : new Date(startDate)
    const end = endDate instanceof Date ? endDate : new Date(endDate)
    return {
      ...(existing || {}),
      id: existing?.id || createSequentialId('SUB', subscriptions),
      hostelId: h.id,
      hostel: h.hostel,
      packageId: pkg.id,
      plan: pkg.name,
      amount: formatCurrency(pkg.finalPrice, pkg.currency),
      duration: formatDurationLabel(pkg),
      startDate: formatHostelDate(start),
      endDate: formatHostelDate(end),
      status: getSubscriptionStatus(formatHostelDate(start), formatHostelDate(end), 'Active'),
      paymentStatus: existing?.paymentStatus || 'Paid',
      updatedAt: new Date().toISOString(),
      createdAt: existing?.createdAt || new Date().toISOString(),
    }
  }

  if (!hostel) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[40px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <PageBackHeader title="Hostel Details" backTo={APP_ROUTES.hostels} />
        <p className="text-[15px] font-medium text-[#121212]">Hostel not found</p>
      </div>
    )
  }

  const packageName = subscription?.plan || hostel.plan
  const startDate = subscription?.startDate || hostel.subscriptionStart
  const endDate = subscription?.endDate || hostel.subscriptionEnd
  const subStatus =
    subscription?.status || hostel.subscriptionStatus || (packageName ? '—' : 'None')

  return (
    <>
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        <PageBackHeader
          title="Hostel Details"
          backTo={APP_ROUTES.hostels}
          ariaLabel="Back to Hostels"
        />

        <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] text-[#667085]">
            ID: <span className="font-semibold text-[#121212]">{hostel.id}</span>
          </p>
          <StatusBadge status={hostel.status} />
        </div>

        <div className="rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          {hostel.logo ? (
            <div className="mb-[18px] flex items-center gap-[14px] border-b border-[#EEF0F4] pb-[18px]">
              <img
                src={hostel.logo}
                alt={`${hostel.hostel} logo`}
                className="h-[64px] w-[64px] rounded-[16px] border border-[#E6EAF0] object-cover"
              />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#98A2B3]">Hostel Photo / Logo</p>
                <p className="mt-[6px] truncate text-[14px] font-semibold text-[#121212]">
                  {hostel.hostel}
                </p>
              </div>
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Hostel Name" value={hostel.hostel} />
            <InfoField label="Admin Name" value={hostel.admin} />
            <InfoField label="City" value={hostel.city} />
            <InfoField label="Assigned Package" value={packageName} />
            <InfoField label="Email" value={hostel.email} />
            <InfoField label="Phone" value={hostel.phone} />
            <InfoField label="CNIC" value={hostel.cnic} />
            <InfoField label="Admin Password" value={hostel.password} />
            <InfoField label="Date" value={hostel.date} />
            <InfoField label="Activity" value={hostel.activity} />
            <div className="sm:col-span-2">
              <InfoField label="Address" value={hostel.address} />
            </div>
          </div>
        </div>

        <div className="mt-[16px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          <div className="mb-[14px] flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold text-[#121212]">Subscription</p>
            {subStatus && subStatus !== '—' && subStatus !== 'None' ? (
              <StatusBadge status={subStatus} />
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Package" value={packageName} />
            <InfoField label="Duration" value={subscription?.duration || '—'} />
            <InfoField label="Start Date" value={startDate} />
            <InfoField label="Expiry Date" value={endDate} />
            <InfoField label="Subscription Status" value={subStatus} />
            <InfoField label="Payment Status" value={subscription?.paymentStatus || '—'} />
          </div>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.hostels)}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => {
              if (subscription) {
                setManageOpen(true)
              } else {
                setAssignOpen(true)
              }
            }}
            className="rounded-full border border-[#00265C] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#00265C] transition-colors hover:bg-[#F5F8FC]"
          >
            Manage Subscription
          </button>
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.hostelEdit(hostel.id))}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            Edit Hostel
          </button>
        </div>
      </div>

      <ManageSubscriptionModal
        open={manageOpen}
        subscription={subscription}
        packages={packages}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setManageOpen(false)
        }}
        onRenew={async ({ subscription: sub, pkg, startDate: s, endDate: e }) => {
          setSubmitting(true)
          try {
            await new Promise((resolve) => setTimeout(resolve, 180))
            const payload = buildPayload({ existing: sub, hostel, pkg, startDate: s, endDate: e })
            persistSubscriptions(
              subscriptions.map((row) => (row.id === sub.id ? { ...row, ...payload } : row)),
            )
            syncHostelSubscription(hostel, pkg, payload)
            showToast('Subscription renewed successfully')
            setManageOpen(false)
          } finally {
            setSubmitting(false)
          }
        }}
        onChangePackage={async ({ subscription: sub, pkg, startDate: s, endDate: e }) => {
          setSubmitting(true)
          try {
            await new Promise((resolve) => setTimeout(resolve, 180))
            const payload = buildPayload({ existing: sub, hostel, pkg, startDate: s, endDate: e })
            persistSubscriptions(
              subscriptions.map((row) => (row.id === sub.id ? { ...row, ...payload } : row)),
            )
            syncHostelSubscription(hostel, pkg, payload)
            showToast('Subscription package updated')
            setManageOpen(false)
          } finally {
            setSubmitting(false)
          }
        }}
        onCancelSubscription={(sub) => {
          persistSubscriptions(
            subscriptions.map((row) =>
              row.id === sub.id
                ? { ...row, status: 'Cancelled', updatedAt: new Date().toISOString() }
                : row,
            ),
          )
          syncHostelSubscription(hostel, null, null, { subscriptionStatus: 'Cancelled' })
          showToast('Subscription cancelled')
          setManageOpen(false)
        }}
      />

      <AssignPackageModal
        open={assignOpen}
        packages={packages}
        hostels={[hostel]}
        initialPackage={packages.find((pkg) => pkg.id === hostel.packageId) || null}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setAssignOpen(false)
        }}
        onConfirm={async ({ pkg, hostels: selectedHostels, startDate, endDate }) => {
          setSubmitting(true)
          try {
            await new Promise((resolve) => setTimeout(resolve, 180))
            let nextSubs = [...subscriptions]
            selectedHostels.forEach((h) => {
              const existingIndex = nextSubs.findIndex(
                (row) =>
                  row.hostelId === h.id &&
                  ['Active', 'Pending', 'Expiring'].includes(row.status),
              )
              const existing = existingIndex >= 0 ? nextSubs[existingIndex] : null
              const payload = buildPayload({
                existing,
                hostel: h,
                pkg,
                startDate,
                endDate: endDate || addDurationToDate(startDate, pkg),
              })
              if (existing) {
                nextSubs[existingIndex] = { ...payload, id: existing.id }
                syncHostelSubscription(h, pkg, nextSubs[existingIndex])
              } else {
                const created = { ...payload, id: createSequentialId('SUB', nextSubs) }
                nextSubs = [created, ...nextSubs]
                syncHostelSubscription(h, pkg, created)
              }
            })
            persistSubscriptions(nextSubs)
            showToast('Package assigned successfully')
            setAssignOpen(false)
          } finally {
            setSubmitting(false)
          }
        }}
      />

      <HostelToast toast={toast} onClose={clearToast} />
    </>
  )
}
