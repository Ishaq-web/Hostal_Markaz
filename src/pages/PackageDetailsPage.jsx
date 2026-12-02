import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import PageBackHeader from '../components/common/PageBackHeader'
import StatusBadge from '../components/common/StatusBadge'
import AppToast from '../components/common/AppToast'
import AssignPackageModal from '../components/plans/AssignPackageModal'
import ManageSubscriptionModal from '../components/plans/ManageSubscriptionModal'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { useHostels } from '../context/HostelsContext'
import {
  PLANS_STORAGE_KEY,
  formatCurrency,
  formatDurationLabel,
  getSubscriptionsForPackage,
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

function InfoField({ label, value, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : 'min-w-0'}>
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

export default function PackageDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hostels } = useHostels()
  const { items: packages, toast, clearToast, showToast } = useLocalCollection(
    PLANS_STORAGE_KEY,
    initialPackages,
  )
  const { items: subscriptions, setItems: setSubscriptions } = useLocalCollection(
    SUBSCRIPTIONS_STORAGE_KEY,
    initialSubscriptions,
  )
  const pkg = useMemo(() => packages.find((row) => row.id === id) || null, [packages, id])
  const assigned = useMemo(
    () => getSubscriptionsForPackage(pkg, subscriptions),
    [pkg, subscriptions],
  )
  const [assignOpen, setAssignOpen] = useState(false)
  const [manageOpen, setManageOpen] = useState(false)
  const [manageSub, setManageSub] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const persistSubscriptions = (next) => {
    setSubscriptions(next)
    writeCollection(SUBSCRIPTIONS_STORAGE_KEY, next)
  }

  const syncHostelSubscription = (hostel, packageRow, subscription, extra = {}) => {
    if (!hostel?.id) return
    const all = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
    const next = all.map((row) =>
      row.id === hostel.id
        ? normalizeHostel(
            {
              ...row,
              plan: packageRow?.name ?? row.plan,
              packageId: packageRow?.id ?? row.packageId,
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

  if (!pkg) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[40px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <PageBackHeader title="Package Details" backTo={APP_ROUTES.plans} />
        <p className="text-[15px] font-medium text-[#121212]">Package not found</p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        <PageBackHeader
          title="Package Details"
          backTo={APP_ROUTES.plans}
          ariaLabel="Back to Plans"
        />

        <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] text-[#667085]">
            ID: <span className="font-semibold text-[#121212]">{pkg.id}</span>
          </p>
          <StatusBadge status={pkg.status} />
        </div>

        <div className="rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Package Name" value={pkg.name} />
            <InfoField label="Package Code" value={pkg.code} />
            <InfoField label="Package Type" value={pkg.type} />
            <InfoField label="Duration" value={formatDurationLabel(pkg)} />
            <InfoField label="Original Price" value={formatCurrency(pkg.price, pkg.currency)} />
            <InfoField label="Discount" value={pkg.discount ? `${pkg.discount}%` : 'None'} />
            <InfoField label="Final Price" value={formatCurrency(pkg.finalPrice, pkg.currency)} />
            <InfoField label="Created Date" value={formatHostelDate(pkg.createdAt)} />
            <InfoField
              label="Max Students"
              value={pkg.maxStudents === '' || pkg.maxStudents == null ? '—' : pkg.maxStudents}
            />
            <InfoField
              label="Max Rooms"
              value={pkg.maxRooms === '' || pkg.maxRooms == null ? '—' : pkg.maxRooms}
            />
            <InfoField label="Description" value={pkg.description} full />
          </div>
        </div>

        <div className="mt-[16px]">
          <p className="mb-[10px] text-[12px] font-medium text-[#98A2B3]">Package Features</p>
          <div className="flex flex-wrap gap-[8px]">
            {(pkg.features || []).length > 0 ? (
              pkg.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-[#EEF4FF] px-[12px] py-[6px] text-[12px] font-semibold text-[#3538CD]"
                >
                  {feature}
                </span>
              ))
            ) : (
              <span className="text-[13px] text-[#98A2B3]">No features listed</span>
            )}
          </div>
        </div>

        <div className="mt-[18px]">
          <p className="mb-[10px] text-[12px] font-medium text-[#98A2B3]">Assigned Hostels</p>
          <div className="overflow-hidden rounded-[16px] border border-[#EEF0F4]">
            {assigned.length === 0 ? (
              <p className="px-[16px] py-[18px] text-center text-[13px] text-[#98A2B3]">
                No hostels assigned to this package yet
              </p>
            ) : (
              <div className="divide-y divide-[#EEF0F4]">
                {assigned.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-[16px] py-[12px]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#121212]">
                        {sub.hostel}
                      </p>
                      <p className="mt-[2px] text-[12px] text-[#667085]">
                        {sub.hostelId || '—'} · {sub.startDate} → {sub.endDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={sub.status} />
                      <button
                        type="button"
                        onClick={() => {
                          setManageSub(sub)
                          setManageOpen(true)
                        }}
                        className="rounded-full border border-[#E6EAF0] px-[12px] py-[6px] text-[12px] font-semibold text-[#00265C] hover:border-[#00265C]"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.plans)}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.packageEdit(pkg.id))}
            className="rounded-full border border-[#00265C] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#00265C] transition-colors hover:bg-[#F5F8FC]"
          >
            Edit Package
          </button>
          <button
            type="button"
            onClick={() => setAssignOpen(true)}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            Assign Package
          </button>
        </div>
      </div>

      <AssignPackageModal
        open={assignOpen}
        packages={packages}
        hostels={hostels}
        initialPackage={pkg}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setAssignOpen(false)
        }}
        onConfirm={async ({ pkg: selectedPkg, hostels: selectedHostels, startDate, endDate }) => {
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
              const start = startDate instanceof Date ? startDate : new Date(startDate)
              const end = endDate instanceof Date ? endDate : new Date(endDate)
              const payload = {
                ...(existing || {}),
                id: existing?.id || createSequentialId('SUB', nextSubs),
                hostelId: hostel.id,
                hostel: hostel.hostel,
                packageId: selectedPkg.id,
                plan: selectedPkg.name,
                amount: formatCurrency(selectedPkg.finalPrice, selectedPkg.currency),
                duration: formatDurationLabel(selectedPkg),
                startDate: formatHostelDate(start),
                endDate: formatHostelDate(end),
                status: getSubscriptionStatus(
                  formatHostelDate(start),
                  formatHostelDate(end),
                  'Active',
                ),
                paymentStatus: 'Paid',
                updatedAt: new Date().toISOString(),
                createdAt: existing?.createdAt || new Date().toISOString(),
              }
              if (existing) {
                nextSubs[existingIndex] = payload
                syncHostelSubscription(hostel, selectedPkg, payload)
              } else {
                nextSubs = [payload, ...nextSubs]
                syncHostelSubscription(hostel, selectedPkg, payload)
              }
            })
            persistSubscriptions(nextSubs)
            showToast(
              selectedHostels.length === 1
                ? 'Package assigned successfully'
                : `Package assigned to ${selectedHostels.length} hostels`,
            )
            setAssignOpen(false)
          } finally {
            setSubmitting(false)
          }
        }}
      />

      <ManageSubscriptionModal
        open={manageOpen}
        subscription={manageSub}
        packages={packages}
        submitting={submitting}
        onCancel={() => {
          if (submitting) return
          setManageOpen(false)
          setManageSub(null)
        }}
        onRenew={async ({ subscription, pkg: selectedPkg, startDate, endDate }) => {
          setSubmitting(true)
          try {
            await new Promise((resolve) => setTimeout(resolve, 180))
            const hostel =
              hostels.find((row) => row.id === subscription.hostelId) || {
                id: subscription.hostelId,
                hostel: subscription.hostel,
              }
            const start = startDate instanceof Date ? startDate : new Date(startDate)
            const end = endDate instanceof Date ? endDate : new Date(endDate)
            const payload = {
              ...subscription,
              packageId: selectedPkg.id,
              plan: selectedPkg.name,
              amount: formatCurrency(selectedPkg.finalPrice, selectedPkg.currency),
              duration: formatDurationLabel(selectedPkg),
              startDate: formatHostelDate(start),
              endDate: formatHostelDate(end),
              status: getSubscriptionStatus(
                formatHostelDate(start),
                formatHostelDate(end),
                'Active',
              ),
              updatedAt: new Date().toISOString(),
            }
            persistSubscriptions(
              subscriptions.map((row) =>
                row.id === subscription.id ? { ...row, ...payload } : row,
              ),
            )
            if (hostel.id) syncHostelSubscription(hostel, selectedPkg, payload)
            showToast('Subscription renewed successfully')
            setManageOpen(false)
            setManageSub(null)
          } finally {
            setSubmitting(false)
          }
        }}
        onChangePackage={async ({ subscription, pkg: selectedPkg, startDate, endDate }) => {
          setSubmitting(true)
          try {
            await new Promise((resolve) => setTimeout(resolve, 180))
            const hostel =
              hostels.find((row) => row.id === subscription.hostelId) || {
                id: subscription.hostelId,
                hostel: subscription.hostel,
              }
            const start = startDate instanceof Date ? startDate : new Date(startDate)
            const end = endDate instanceof Date ? endDate : new Date(endDate)
            const payload = {
              ...subscription,
              packageId: selectedPkg.id,
              plan: selectedPkg.name,
              amount: formatCurrency(selectedPkg.finalPrice, selectedPkg.currency),
              duration: formatDurationLabel(selectedPkg),
              startDate: formatHostelDate(start),
              endDate: formatHostelDate(end),
              status: getSubscriptionStatus(
                formatHostelDate(start),
                formatHostelDate(end),
                'Active',
              ),
              updatedAt: new Date().toISOString(),
            }
            persistSubscriptions(
              subscriptions.map((row) =>
                row.id === subscription.id ? { ...row, ...payload } : row,
              ),
            )
            if (hostel.id) syncHostelSubscription(hostel, selectedPkg, payload)
            showToast('Subscription package updated')
            setManageOpen(false)
            setManageSub(null)
          } finally {
            setSubmitting(false)
          }
        }}
        onCancelSubscription={(subscription) => {
          persistSubscriptions(
            subscriptions.map((row) =>
              row.id === subscription.id
                ? { ...row, status: 'Cancelled', updatedAt: new Date().toISOString() }
                : row,
            ),
          )
          const hostel = hostels.find((row) => row.id === subscription.hostelId)
          if (hostel) {
            syncHostelSubscription(hostel, null, null, { subscriptionStatus: 'Cancelled' })
          }
          showToast('Subscription cancelled')
          setManageOpen(false)
          setManageSub(null)
        }}
      />

      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
