import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import CustomSelect from '../common/CustomSelect'
import {
  addDurationToDate,
  formatCurrency,
  formatDurationLabel,
} from '../../data/plansData'
import { formatHostelDate } from '../../data/hostelsData'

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

export default function AssignPackageModal({
  open,
  packages = [],
  hostels = [],
  initialPackage = null,
  submitting = false,
  onCancel,
  onConfirm,
}) {
  const [packageId, setPackageId] = useState('')
  const [selectedHostelIds, setSelectedHostelIds] = useState([])
  const [startDate, setStartDate] = useState('')
  const [hostelQuery, setHostelQuery] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) return
    const today = new Date()
    const iso = today.toISOString().slice(0, 10)
    setPackageId(initialPackage?.id || packages.find((p) => p.status === 'Active')?.id || '')
    setSelectedHostelIds([])
    setStartDate(iso)
    setHostelQuery('')
    setErrors({})
  }, [open, initialPackage, packages])

  const selectedPackage = useMemo(
    () => packages.find((row) => row.id === packageId) || null,
    [packages, packageId],
  )

  const expiryDate = useMemo(() => {
    if (!selectedPackage || !startDate) return null
    return addDurationToDate(startDate, selectedPackage)
  }, [selectedPackage, startDate])

  const filteredHostels = useMemo(() => {
    const q = hostelQuery.trim().toLowerCase()
    return hostels.filter((hostel) => {
      if (!q) return true
      return (
        hostel.hostel?.toLowerCase().includes(q) ||
        hostel.id?.toLowerCase().includes(q) ||
        hostel.admin?.toLowerCase().includes(q) ||
        hostel.city?.toLowerCase().includes(q)
      )
    })
  }, [hostels, hostelQuery])

  if (!open) return null

  const toggleHostel = (id) => {
    setSelectedHostelIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
    setErrors((prev) => ({ ...prev, hostels: '' }))
  }

  const selectAllVisible = () => {
    const ids = filteredHostels.map((h) => h.id)
    setSelectedHostelIds((prev) => Array.from(new Set([...prev, ...ids])))
    setErrors((prev) => ({ ...prev, hostels: '' }))
  }

  const validate = () => {
    const next = {}
    if (!packageId || !selectedPackage) next.packageId = 'Select a package'
    else if (selectedPackage.status !== 'Active') {
      next.packageId = 'Only active packages can be assigned'
    }
    if (!selectedHostelIds.length) next.hostels = 'Select at least one hostel'
    if (!startDate) next.startDate = 'Start date is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleConfirm = () => {
    if (submitting) return
    if (!validate()) return
    const selectedHostels = hostels.filter((h) => selectedHostelIds.includes(h.id))
    onConfirm?.({
      pkg: selectedPackage,
      hostels: selectedHostels,
      startDate,
      endDate: expiryDate,
    })
  }

  const packageOptions = packages.map((pkg) => ({
    value: pkg.id,
    label: `${pkg.name} (${formatCurrency(pkg.finalPrice, pkg.currency)})`,
    disabled: pkg.status !== 'Active',
  }))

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
        className="max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
          Assign Package to Hostels
        </h2>
        <p className="mt-[8px] text-[13px] text-[#667085]">
          Select one or more hostels and confirm the subscription period.
        </p>

        <div className="mt-[20px] flex flex-col gap-[14px]">
          <Field label="Package" error={errors.packageId}>
            <CustomSelect
              value={packageId}
              onChange={(value) => {
                setPackageId(value)
                setErrors((prev) => ({ ...prev, packageId: '' }))
              }}
              options={packageOptions}
              size="lg"
              fullWidth
              searchable
              placeholder="Select package"
            />
          </Field>

          {selectedPackage ? (
            <div className="grid grid-cols-1 gap-[12px] rounded-[16px] border border-[#EEF0F4] bg-[#F8FAFC] px-[16px] py-[14px] sm:grid-cols-3">
              <div>
                <p className="text-[12px] text-[#98A2B3]">Price</p>
                <p className="mt-[4px] text-[13px] font-semibold text-[#121212]">
                  {formatCurrency(selectedPackage.finalPrice, selectedPackage.currency)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Duration</p>
                <p className="mt-[4px] text-[13px] font-semibold text-[#121212]">
                  {formatDurationLabel(selectedPackage)}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[#98A2B3]">Type</p>
                <p className="mt-[4px] text-[13px] font-semibold text-[#121212]">
                  {selectedPackage.type}
                </p>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <Field label="Subscription Start Date" error={errors.startDate}>
              <input
                className={inputClass}
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value)
                  setErrors((prev) => ({ ...prev, startDate: '' }))
                }}
              />
            </Field>
            <Field label="Subscription Expiry Date">
              <div className="flex h-[46px] items-center rounded-full border border-[#E8EAF0] bg-[#F8FAFC] px-[18px] text-[13px] font-semibold text-[#121212]">
                {expiryDate ? formatHostelDate(expiryDate) : '—'}
              </div>
            </Field>
          </div>

          <Field label="Select Hostels" error={errors.hostels}>
            <div className="relative mb-[10px]">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-[16px] -translate-y-1/2 text-[#98A2B3]"
              />
              <input
                className={`${inputClass} pl-[42px]`}
                value={hostelQuery}
                onChange={(e) => setHostelQuery(e.target.value)}
                placeholder="Search by name, ID, admin, or city"
              />
            </div>
            <div className="mb-[8px] flex items-center justify-between">
              <p className="text-[12px] text-[#667085]">
                {selectedHostelIds.length} selected
              </p>
              <button
                type="button"
                onClick={selectAllVisible}
                className="text-[12px] font-semibold text-[#00265C] hover:underline"
              >
                Select all visible
              </button>
            </div>
            <div className="max-h-[240px] overflow-y-auto rounded-[16px] border border-[#EEF0F4]">
              {filteredHostels.length === 0 ? (
                <p className="px-[16px] py-[18px] text-center text-[13px] text-[#98A2B3]">
                  No hostels found
                </p>
              ) : (
                filteredHostels.map((hostel) => {
                  const checked = selectedHostelIds.includes(hostel.id)
                  return (
                    <label
                      key={hostel.id}
                      className={`flex cursor-pointer items-start gap-3 border-b border-[#EEF0F4] px-[14px] py-[12px] last:border-b-0 ${
                        checked ? 'bg-[#F5F8FC]' : 'bg-white hover:bg-[#FAFBFC]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleHostel(hostel.id)}
                        className="mt-[3px] h-[16px] w-[16px] accent-[#00265C]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-[#121212]">
                          {hostel.hostel}
                        </p>
                        <p className="mt-[2px] text-[12px] text-[#667085]">
                          {hostel.id} · {hostel.admin || '—'} · {hostel.city || '—'}
                        </p>
                      </div>
                    </label>
                  )
                })
              )}
            </div>
          </Field>
        </div>

        <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={submitting}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
          >
            {submitting ? 'Assigning...' : 'Confirm Assignment'}
          </button>
        </div>
      </div>
    </div>
  )
}
