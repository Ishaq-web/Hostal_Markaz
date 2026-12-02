import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, X } from 'lucide-react'
import CustomSelect from '../common/CustomSelect'
import PageBackHeader from '../common/PageBackHeader'
import {
  DURATION_TYPES,
  DURATION_UNITS,
  FEATURE_SUGGESTIONS,
  PACKAGE_STATUS_OPTIONS,
  PACKAGE_TYPES,
  calculateFinalPrice,
  formatCurrency,
  generatePackageCode,
} from '../../data/plansData'

function Field({ label, error, children, optional }) {
  return (
    <div className="min-w-0">
      <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
        {label}
        {optional ? <span className="ml-1 font-medium text-[#98A2B3]">(optional)</span> : null}
      </label>
      {children}
      {error ? <p className="mt-[6px] text-[12px] text-[#F04438]">{error}</p> : null}
    </div>
  )
}

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]'

const emptyForm = {
  name: '',
  description: '',
  code: '',
  type: 'Standard',
  durationType: 'Monthly',
  durationValue: '1',
  durationUnit: 'Months',
  price: '',
  currency: 'PKR',
  discount: '0',
  maxStudents: '',
  maxRooms: '',
  features: [],
  status: 'Active',
  startAvailability: '',
  endAvailability: '',
  featureInput: '',
}

export default function PackageFormModal({
  open = true,
  asPage = false,
  mode = 'create',
  initialPackage = null,
  existingPackages = [],
  submitting = false,
  backTo,
  onCancel,
  onSubmit,
}) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [codeTouched, setCodeTouched] = useState(false)
  const active = asPage || open

  const packageIdsKey = useMemo(
    () => existingPackages.map((pkg) => pkg.id).join('|'),
    [existingPackages],
  )

  useEffect(() => {
    if (!active) return

    if (mode === 'edit' && initialPackage) {
      setForm({
        name: initialPackage.name || '',
        description: initialPackage.description || '',
        code: initialPackage.code || '',
        type: initialPackage.type || 'Standard',
        durationType: initialPackage.durationType || 'Monthly',
        durationValue: String(initialPackage.durationValue || 1),
        durationUnit: initialPackage.durationUnit || 'Months',
        price: String(initialPackage.price ?? ''),
        currency: initialPackage.currency || 'PKR',
        discount: String(initialPackage.discount ?? 0),
        maxStudents:
          initialPackage.maxStudents === '' || initialPackage.maxStudents == null
            ? ''
            : String(initialPackage.maxStudents),
        maxRooms:
          initialPackage.maxRooms === '' || initialPackage.maxRooms == null
            ? ''
            : String(initialPackage.maxRooms),
        features: Array.isArray(initialPackage.features) ? [...initialPackage.features] : [],
        status: initialPackage.status || 'Active',
        startAvailability: initialPackage.startAvailability
          ? String(initialPackage.startAvailability).slice(0, 10)
          : '',
        endAvailability: initialPackage.endAvailability
          ? String(initialPackage.endAvailability).slice(0, 10)
          : '',
        featureInput: '',
      })
      setCodeTouched(true)
    } else {
      setForm({ ...emptyForm, code: generatePackageCode('Package', existingPackages) })
      setCodeTouched(false)
    }
    setErrors({})
    // packageIdsKey tracks existingPackages identity without looping on new array refs
  }, [active, mode, initialPackage, packageIdsKey])

  const finalPrice = useMemo(
    () => calculateFinalPrice(form.price, form.discount),
    [form.price, form.discount],
  )

  if (!active) return null

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'name' && !codeTouched) {
        next.code = generatePackageCode(value, existingPackages)
      }
      return next
    })
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const addFeature = (raw) => {
    const value = String(raw || form.featureInput || '').trim()
    if (!value) return
    setForm((prev) => {
      if (prev.features.some((f) => f.toLowerCase() === value.toLowerCase())) return prev
      return { ...prev, features: [...prev.features, value], featureInput: '' }
    })
    setErrors((prev) => ({ ...prev, features: '' }))
  }

  const removeFeature = (feature) => {
    setForm((prev) => ({
      ...prev,
      features: prev.features.filter((item) => item !== feature),
    }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Package name is required'
    if (!form.description.trim()) next.description = 'Package description is required'
    if (!form.code.trim()) next.code = 'Package code is required'
    else {
      const duplicate = existingPackages.find(
        (row) =>
          row.code?.toUpperCase() === form.code.trim().toUpperCase() &&
          row.id !== initialPackage?.id,
      )
      if (duplicate) next.code = 'Package code already exists'
    }
    if (!form.type) next.type = 'Package type is required'
    if (!form.durationType) next.durationType = 'Duration is required'
    if (form.durationType === 'Custom') {
      if (!form.durationValue || Number(form.durationValue) < 1) {
        next.durationValue = 'Enter a valid duration value'
      }
      if (!form.durationUnit) next.durationUnit = 'Select a duration unit'
    }
    if (form.price === '' || Number(form.price) < 0 || Number.isNaN(Number(form.price))) {
      next.price = 'Enter a valid package price'
    }
    const discount = Number(form.discount)
    if (Number.isNaN(discount) || discount < 0 || discount > 100) {
      next.discount = 'Discount must be between 0 and 100'
    }
    if (form.maxStudents !== '' && (Number.isNaN(Number(form.maxStudents)) || Number(form.maxStudents) < 0)) {
      next.maxStudents = 'Enter a valid student limit'
    }
    if (form.maxRooms !== '' && (Number.isNaN(Number(form.maxRooms)) || Number(form.maxRooms) < 0)) {
      next.maxRooms = 'Enter a valid room limit'
    }
    if (
      form.startAvailability &&
      form.endAvailability &&
      form.endAvailability < form.startAvailability
    ) {
      next.endAvailability = 'End date must be after start date'
    }
    if (!form.features.length) next.features = 'Add at least one package feature'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting) return
    if (!validate()) return

    onSubmit?.({
      name: form.name.trim(),
      description: form.description.trim(),
      code: form.code.trim().toUpperCase(),
      type: form.type,
      durationType: form.durationType,
      durationValue: Number(form.durationValue) || 1,
      durationUnit: form.durationUnit,
      price: Number(form.price) || 0,
      currency: form.currency || 'PKR',
      discount: Number(form.discount) || 0,
      finalPrice,
      maxStudents: form.maxStudents === '' ? '' : Number(form.maxStudents),
      maxRooms: form.maxRooms === '' ? '' : Number(form.maxRooms),
      features: form.features,
      status: form.status,
      startAvailability: form.startAvailability || '',
      endAvailability: form.endAvailability || '',
    })
  }

  const suggested = FEATURE_SUGGESTIONS.filter(
    (item) => !form.features.some((f) => f.toLowerCase() === item.toLowerCase()),
  )

  const title = mode === 'edit' ? 'Edit Package' : 'Create New Package'
  const description =
    mode === 'edit'
      ? 'Update package details, pricing, and features.'
      : 'Define a subscription package for hostels on Hostel Markaz.'

  const content = (
    <>
      {asPage ? (
        <PageBackHeader
          title={title}
          backTo={backTo}
          onBack={onCancel}
          ariaLabel="Back to Plans"
        />
      ) : (
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
          {title}
        </h2>
      )}
      <p className={`${asPage ? 'mt-[-8px]' : 'mt-[8px]'} text-[13px] text-[#667085]`}>
        {description}
      </p>

      <form className="mt-[20px] flex flex-col gap-[18px]" onSubmit={handleSubmit}>
          <div>
            <p className="mb-[12px] text-[12px] font-semibold tracking-[0.04em] text-[#98A2B3] uppercase">
              Basic Information
            </p>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <Field label="Package Name" error={errors.name}>
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Premium Package"
                />
              </Field>
              <Field label="Package Code" error={errors.code}>
                <input
                  className={inputClass}
                  value={form.code}
                  onChange={(e) => {
                    setCodeTouched(true)
                    updateField('code', e.target.value.toUpperCase())
                  }}
                  placeholder="PREM-01"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Package Description" error={errors.description}>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Describe what this package includes..."
                    className="w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-white px-[16px] py-[14px] text-[13px] leading-[1.5] text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]"
                  />
                </Field>
              </div>
              <Field label="Package Type" error={errors.type}>
                <CustomSelect
                  value={form.type}
                  onChange={(value) => updateField('type', value)}
                  options={PACKAGE_TYPES}
                  size="lg"
                  fullWidth
                />
              </Field>
              <Field label="Package Status" error={errors.status}>
                <CustomSelect
                  value={form.status}
                  onChange={(value) => updateField('status', value)}
                  options={PACKAGE_STATUS_OPTIONS}
                  size="lg"
                  fullWidth
                />
              </Field>
            </div>
          </div>

          <div>
            <p className="mb-[12px] text-[12px] font-semibold tracking-[0.04em] text-[#98A2B3] uppercase">
              Duration
            </p>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <Field label="Duration Type" error={errors.durationType}>
                <CustomSelect
                  value={form.durationType}
                  onChange={(value) => updateField('durationType', value)}
                  options={DURATION_TYPES}
                  size="lg"
                  fullWidth
                />
              </Field>
              {form.durationType === 'Custom' ? (
                <>
                  <Field label="Duration Value" error={errors.durationValue}>
                    <input
                      className={inputClass}
                      type="number"
                      min="1"
                      value={form.durationValue}
                      onChange={(e) => updateField('durationValue', e.target.value)}
                      placeholder="1"
                    />
                  </Field>
                  <Field label="Duration Unit" error={errors.durationUnit}>
                    <CustomSelect
                      value={form.durationUnit}
                      onChange={(value) => updateField('durationUnit', value)}
                      options={DURATION_UNITS}
                      size="lg"
                      fullWidth
                    />
                  </Field>
                </>
              ) : null}
            </div>
          </div>

          <div>
            <p className="mb-[12px] text-[12px] font-semibold tracking-[0.04em] text-[#98A2B3] uppercase">
              Pricing
            </p>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <Field label="Package Price" error={errors.price}>
                <input
                  className={inputClass}
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => updateField('price', e.target.value)}
                  placeholder="5000"
                />
              </Field>
              <Field label="Currency">
                <CustomSelect
                  value={form.currency}
                  onChange={(value) => updateField('currency', value)}
                  options={['PKR']}
                  size="lg"
                  fullWidth
                />
              </Field>
              <Field label="Discount (%)" error={errors.discount} optional>
                <input
                  className={inputClass}
                  type="number"
                  min="0"
                  max="100"
                  value={form.discount}
                  onChange={(e) => updateField('discount', e.target.value)}
                  placeholder="0"
                />
              </Field>
              <Field label="Final Price">
                <div className="flex h-[46px] items-center rounded-full border border-[#E8EAF0] bg-[#F8FAFC] px-[18px] text-[13px] font-semibold text-[#121212]">
                  {formatCurrency(finalPrice, form.currency)}
                </div>
              </Field>
            </div>
          </div>

          <div>
            <p className="mb-[12px] text-[12px] font-semibold tracking-[0.04em] text-[#98A2B3] uppercase">
              Additional Settings
            </p>
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <Field label="Max Students" error={errors.maxStudents} optional>
                <input
                  className={inputClass}
                  type="number"
                  min="0"
                  value={form.maxStudents}
                  onChange={(e) => updateField('maxStudents', e.target.value)}
                  placeholder="100"
                />
              </Field>
              <Field label="Max Rooms" error={errors.maxRooms} optional>
                <input
                  className={inputClass}
                  type="number"
                  min="0"
                  value={form.maxRooms}
                  onChange={(e) => updateField('maxRooms', e.target.value)}
                  placeholder="40"
                />
              </Field>
              <Field label="Start Availability" optional>
                <input
                  className={inputClass}
                  type="date"
                  value={form.startAvailability}
                  onChange={(e) => updateField('startAvailability', e.target.value)}
                />
              </Field>
              <Field label="Expiry / End Date" error={errors.endAvailability} optional>
                <input
                  className={inputClass}
                  type="date"
                  value={form.endAvailability}
                  onChange={(e) => updateField('endAvailability', e.target.value)}
                />
              </Field>
            </div>

            <div className="mt-[14px]">
              <Field label="Package Features" error={errors.features}>
                <div className="flex gap-[8px]">
                  <input
                    className={inputClass}
                    value={form.featureInput}
                    onChange={(e) => updateField('featureInput', e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addFeature()
                      }
                    }}
                    placeholder="Add a custom feature"
                  />
                  <button
                    type="button"
                    onClick={() => addFeature()}
                    className="inline-flex h-[46px] shrink-0 items-center gap-1 rounded-full bg-[#00265C] px-[16px] text-[13px] font-semibold text-white transition-colors hover:bg-[#001F4D]"
                  >
                    <Plus size={16} strokeWidth={2} />
                    Add
                  </button>
                </div>
              </Field>

              {suggested.length > 0 ? (
                <div className="mt-[10px] flex flex-wrap gap-[8px]">
                  {suggested.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => addFeature(item)}
                      className="rounded-full border border-[#E6EAF0] bg-white px-[12px] py-[6px] text-[12px] font-medium text-[#667085] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                    >
                      + {item}
                    </button>
                  ))}
                </div>
              ) : null}

              {form.features.length > 0 ? (
                <div className="mt-[12px] flex flex-wrap gap-[8px]">
                  {form.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-[12px] py-[6px] text-[12px] font-semibold text-[#3538CD]"
                    >
                      {feature}
                      <button
                        type="button"
                        onClick={() => removeFeature(feature)}
                        className="text-[#3538CD] transition-opacity hover:opacity-70"
                        aria-label={`Remove ${feature}`}
                      >
                        <X size={14} strokeWidth={2} />
                      </button>
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-[8px] grid grid-cols-2 gap-[12px]">
            {backTo && asPage ? (
              <Link
                to={backTo}
                className={`inline-flex items-center justify-center rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] ${
                  submitting ? 'pointer-events-none opacity-60' : ''
                }`}
              >
                Cancel
              </Link>
            ) : (
              <button
                type="button"
                onClick={onCancel}
                disabled={submitting}
                className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
            >
              {submitting
                ? 'Saving...'
                : mode === 'edit'
                  ? 'Save Changes'
                  : 'Create Package'}
            </button>
          </div>
        </form>
    </>
  )

  if (asPage) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        {content}
      </div>
    )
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
        className="max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        {content}
      </div>
    </div>
  )
}
