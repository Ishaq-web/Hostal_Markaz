import { useEffect, useMemo, useState } from 'react'
import CustomSelect from '../common/CustomSelect'
import StatusBadge from '../common/StatusBadge'
import {
  addDurationToDate,
  formatCurrency,
  formatDurationLabel,
  getSubscriptionStatus,
} from '../../data/plansData'
import { formatHostelDate, parseHostelDate } from '../../data/hostelsData'

function Field({ label, error, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">{label}</label>
      {children}
      {error ? <p className="mt-[6px] text-[12px] text-[#F04438]">{error}</p> : null}
    </div>
  )
}

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]'

export default function ManageSubscriptionModal({
  open,
  subscription,
  packages = [],
  submitting = false,
  onCancel,
  onRenew,
  onChangePackage,
  onCancelSubscription,
}) {
  const [mode, setMode] = useState('overview')
  const [packageId, setPackageId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open || !subscription) return
    setMode('overview')
    setPackageId(subscription.packageId || '')
    const parsed = parseHostelDate(subscription.startDate)
    setStartDate(
      parsed
        ? parsed.toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
    )
    setError('')
  }, [open, subscription])

  const selectedPackage = useMemo(
    () => packages.find((row) => row.id === packageId) || null,
    [packages, packageId],
  )

  const previewEnd = useMemo(() => {
    if (!selectedPackage || !startDate) return null
    return addDurationToDate(startDate, selectedPackage)
  }, [selectedPackage, startDate])

  if (!open || !subscription) return null

  const activePackages = packages.filter((pkg) => pkg.status === 'Active')
  const packageOptions = activePackages.map((pkg) => ({
    value: pkg.id,
    label: `${pkg.name} · ${formatCurrency(pkg.finalPrice, pkg.currency)}`,
  }))

  const handleRenew = () => {
    if (submitting) return
    const pkg =
      packages.find((row) => row.id === subscription.packageId) ||
      packages.find(
        (row) =>
          row.name === subscription.plan ||
          row.type === subscription.plan,
      )
    if (!pkg) {
      setError('Original package not found. Change package instead.')
      return
    }
    const base =
      parseHostelDate(subscription.endDate) &&
      parseHostelDate(subscription.endDate) > new Date()
        ? parseHostelDate(subscription.endDate)
        : new Date()
    const nextStart = new Date(base)
    const nextEnd = addDurationToDate(nextStart, pkg)
    onRenew?.({
      subscription,
      pkg,
      startDate: nextStart,
      endDate: nextEnd,
    })
  }

  const handleChange = () => {
    if (submitting) return
    if (!selectedPackage) {
      setError('Select a package')
      return
    }
    if (!startDate) {
      setError('Start date is required')
      return
    }
    onChangePackage?.({
      subscription,
      pkg: selectedPackage,
      startDate: new Date(startDate),
      endDate: previewEnd,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
      role="dialog"
      aria-modal="true"
      onClick={() => {
        if (!submitting) onCancel?.()
      }}
    >
      <div
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
              Manage Subscription
            </h2>
            <p className="mt-[8px] text-[13px] text-[#667085]">
              {subscription.id} · {subscription.hostel}
            </p>
          </div>
          <StatusBadge
            status={getSubscriptionStatus(
              subscription.startDate,
              subscription.endDate,
              subscription.status,
            )}
          />
        </div>

        {mode === 'overview' ? (
          <>
            <div className="mt-[20px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
              <div className="grid grid-cols-1 gap-y-[16px] sm:grid-cols-2">
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Package</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.plan}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Price</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.amount}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Duration</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.duration || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Payment Status</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.paymentStatus || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Start Date</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.startDate}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#98A2B3]">Expiry Date</p>
                  <p className="mt-[6px] text-[14px] font-semibold text-[#121212]">
                    {subscription.endDate}
                  </p>
                </div>
              </div>
            </div>

            {error ? <p className="mt-[12px] text-[12px] text-[#F04438]">{error}</p> : null}

            <div className="mt-[22px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
              <button
                type="button"
                disabled={submitting || subscription.status === 'Cancelled'}
                onClick={handleRenew}
                className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
              >
                Renew Subscription
              </button>
              <button
                type="button"
                disabled={submitting || subscription.status === 'Cancelled'}
                onClick={() => {
                  setMode('change')
                  setError('')
                }}
                className="rounded-full border border-[#00265C] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#00265C] transition-colors hover:bg-[#F5F8FC] disabled:opacity-60"
              >
                Change Package
              </button>
              <button
                type="button"
                disabled={submitting || subscription.status === 'Cancelled'}
                onClick={() => onCancelSubscription?.(subscription)}
                className="rounded-full border border-[#F04438] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#F04438] transition-colors hover:bg-[#FDECEC] disabled:opacity-60"
              >
                Cancel Subscription
              </button>
              <button
                type="button"
                onClick={onCancel}
                disabled={submitting}
                className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mt-[20px] flex flex-col gap-[14px]">
              <Field label="New Package" error={error}>
                <CustomSelect
                  value={packageId}
                  onChange={(value) => {
                    setPackageId(value)
                    setError('')
                  }}
                  options={packageOptions}
                  size="lg"
                  fullWidth
                  searchable
                  placeholder="Select package"
                />
              </Field>
              {selectedPackage ? (
                <div className="rounded-[16px] border border-[#EEF0F4] bg-[#F8FAFC] px-[16px] py-[12px] text-[13px] text-[#667085]">
                  {formatDurationLabel(selectedPackage)} ·{' '}
                  {formatCurrency(selectedPackage.finalPrice, selectedPackage.currency)}
                </div>
              ) : null}
              <Field label="Start Date">
                <input
                  className={inputClass}
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </Field>
              <Field label="New Expiry Date">
                <div className="flex h-[46px] items-center rounded-full border border-[#E8EAF0] bg-[#F8FAFC] px-[18px] text-[13px] font-semibold text-[#121212]">
                  {previewEnd ? formatHostelDate(previewEnd) : '—'}
                </div>
              </Field>
            </div>

            <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
              <button
                type="button"
                onClick={() => {
                  setMode('overview')
                  setError('')
                }}
                disabled={submitting}
                className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleChange}
                disabled={submitting}
                className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
              >
                {submitting ? 'Saving...' : 'Update Package'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
