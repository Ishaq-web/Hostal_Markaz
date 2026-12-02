import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CustomSelect from '../common/CustomSelect'
import PageBackHeader from '../common/PageBackHeader'
import {
  ACTIVITY_OPTIONS,
  PLAN_OPTIONS,
  STATUS_OPTIONS,
  formatHostelDate,
} from '../../data/hostelsData'
import { PLANS_STORAGE_KEY, initialPackages } from '../../data/plansData'
import { useStoredCollection } from '../../hooks/useStoredCollection'

const EMPTY_FORM = {
  hostel: '',
  admin: '',
  city: '',
  email: '',
  phone: '',
  cnic: '',
  password: '',
  logo: '',
  address: '',
  plan: 'Standard',
  status: 'Pending',
  activity: 'Active',
}

const LOGO_MAX_BYTES = 800 * 1024
const LOGO_ACCEPT = 'image/png,image/jpeg,image/jpg,image/webp'

function normalizeCnicInput(value) {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 13)
  if (digits.length <= 5) return digits
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`
}

function isValidCnic(value) {
  return /^\d{5}-\d{7}-\d$/.test(String(value || '').trim())
}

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

export default function HostelFormModal({
  open = true,
  asPage = false,
  mode = 'add',
  initialValues = null,
  submitting = false,
  backTo,
  onCancel,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const packages = useStoredCollection(PLANS_STORAGE_KEY, initialPackages)
  const planOptions = useMemo(() => {
    const names = packages
      .filter((pkg) => pkg.status === 'Active')
      .map((pkg) => pkg.name)
      .filter(Boolean)
    const merged = Array.from(new Set([...names, ...PLAN_OPTIONS, form.plan].filter(Boolean)))
    return merged.length ? merged : PLAN_OPTIONS
  }, [packages, form.plan])
  const active = asPage || open

  useEffect(() => {
    if (!active) return
    setErrors({})
    if (mode === 'edit' && initialValues) {
      setForm({
        hostel: initialValues.hostel || '',
        admin: initialValues.admin || '',
        city: initialValues.city || '',
        email: initialValues.email || '',
        phone: initialValues.phone || '',
        cnic: initialValues.cnic || '',
        password: '',
        logo: initialValues.logo || '',
        address: initialValues.address || '',
        plan: initialValues.plan || 'Standard',
        status: initialValues.status || 'Pending',
        activity: initialValues.activity || 'Active',
      })
    } else {
      setForm(EMPTY_FORM)
    }
  }, [active, mode, initialValues])

  if (!active) return null

  const updateField = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: key === 'cnic' ? normalizeCnicInput(value) : value,
    }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, logo: 'Please select an image file' }))
      event.target.value = ''
      return
    }
    if (file.size > LOGO_MAX_BYTES) {
      setErrors((prev) => ({ ...prev, logo: 'Image must be under 800KB' }))
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      updateField('logo', String(reader.result || ''))
    }
    reader.onerror = () => {
      setErrors((prev) => ({ ...prev, logo: 'Unable to read image file' }))
    }
    reader.readAsDataURL(file)
  }

  const validate = () => {
    const next = {}
    if (!form.hostel.trim()) next.hostel = 'Hostel name is required'
    if (!form.admin.trim()) next.admin = 'Admin name is required'
    if (!form.city.trim()) next.city = 'City is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email'
    }
    if (!form.phone.trim()) next.phone = 'Phone is required'
    if (!form.cnic.trim()) next.cnic = 'CNIC is required'
    else if (!isValidCnic(form.cnic)) next.cnic = 'Enter CNIC as 12345-1234567-1'
    if (mode === 'add') {
      if (!form.password.trim()) next.password = 'Password is required'
      else if (form.password.trim().length < 6) {
        next.password = 'Password must be at least 6 characters'
      }
    } else if (form.password.trim() && form.password.trim().length < 6) {
      next.password = 'Password must be at least 6 characters'
    }
    if (!form.address.trim()) next.address = 'Address is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting) return
    if (!validate()) return

    const payload = {
      ...form,
      hostel: form.hostel.trim(),
      admin: form.admin.trim(),
      city: form.city.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      cnic: form.cnic.trim(),
      address: form.address.trim(),
      date: mode === 'add' ? formatHostelDate(new Date()) : initialValues?.date,
    }

    if (mode === 'edit') {
      if (form.password.trim()) payload.password = form.password.trim()
      else payload.password = initialValues?.password || ''
      payload.logo = form.logo || initialValues?.logo || ''
    } else {
      payload.password = form.password.trim()
      payload.logo = form.logo || ''
    }

    onSubmit(payload)
  }

  const title = mode === 'edit' ? 'Edit Hostel' : 'Add New Hostel'
  const description =
    mode === 'edit'
      ? 'Update hostel information and save your changes.'
      : 'Fill in the hostel details to add it to the list.'

  const content = (
    <>
      {asPage ? (
        <PageBackHeader
          title={title}
          backTo={backTo}
          onBack={onCancel}
          ariaLabel="Back to Hostels"
        />
      ) : (
        <h2
          id="hostel-form-title"
          className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
        >
          {title}
        </h2>
      )}
      <p className={`${asPage ? 'mt-[-8px]' : 'mt-[8px]'} text-[13px] text-[#667085]`}>
        {description}
      </p>

      <form className="mt-[20px] flex flex-col gap-[14px]" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <Field label="Hostel Name" error={errors.hostel}>
              <input
                className={inputClass}
                value={form.hostel}
                onChange={(e) => updateField('hostel', e.target.value)}
                placeholder="Sunrise Boys Hostel"
              />
            </Field>
            <Field label="Admin Name" error={errors.admin}>
              <input
                className={inputClass}
                value={form.admin}
                onChange={(e) => updateField('admin', e.target.value)}
                placeholder="Ahmad Khan"
              />
            </Field>
            <Field label="City" error={errors.city}>
              <input
                className={inputClass}
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="Lahore"
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                className={inputClass}
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="owner@example.com"
              />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="0300-0000000"
              />
            </Field>
            <Field label="CNIC" error={errors.cnic}>
              <input
                className={inputClass}
                value={form.cnic}
                onChange={(e) => updateField('cnic', e.target.value)}
                placeholder="12345-1234567-1"
                inputMode="numeric"
                autoComplete="off"
              />
            </Field>
            <Field
              label={mode === 'edit' ? 'Admin Password (optional)' : 'Admin Password'}
              error={errors.password}
            >
              <input
                className={inputClass}
                type="password"
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder={
                  mode === 'edit' ? 'Leave blank to keep current' : 'Set admin login password'
                }
                autoComplete="new-password"
              />
            </Field>
            <Field label="Plan" error={errors.plan}>
              <CustomSelect
                value={form.plan}
                onChange={(value) => updateField('plan', value)}
                options={planOptions}
                size="lg"
                fullWidth
                searchable
                placeholder="Select plan"
              />
            </Field>
            <Field label="Status" error={errors.status}>
              <CustomSelect
                value={form.status}
                onChange={(value) => updateField('status', value)}
                options={STATUS_OPTIONS}
                size="lg"
                fullWidth
                placeholder="Select status"
              />
            </Field>
            <Field label="Activity" error={errors.activity}>
              <CustomSelect
                value={form.activity}
                onChange={(value) => updateField('activity', value)}
                options={ACTIVITY_OPTIONS}
                size="lg"
                fullWidth
                placeholder="Select activity"
              />
            </Field>
          </div>

          <Field label="Hostel Photo / Logo" error={errors.logo}>
            <div className="flex flex-col gap-[12px] sm:flex-row sm:items-center">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-[#D0D5DD] bg-[#F8FAFC]">
                {form.logo ? (
                  <img
                    src={form.logo}
                    alt="Hostel logo preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="px-[6px] text-center text-[11px] leading-tight text-[#98A2B3]">
                    No photo
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <input
                  type="file"
                  accept={LOGO_ACCEPT}
                  onChange={handleLogoChange}
                  className="block w-full text-[13px] font-medium text-[#121212] file:mr-[12px] file:rounded-full file:border-0 file:bg-[#00265C] file:px-[16px] file:py-[10px] file:text-[12px] file:font-semibold file:text-white hover:file:bg-[#001F4D]"
                />
                <p className="mt-[6px] text-[12px] text-[#98A2B3]">
                  PNG, JPG or WEBP. Max 800KB. Shown on admin panel.
                </p>
                {form.logo ? (
                  <button
                    type="button"
                    onClick={() => updateField('logo', '')}
                    className="mt-[6px] text-[12px] font-semibold text-[#F04438] transition-opacity hover:opacity-80"
                  >
                    Remove photo
                  </button>
                ) : null}
              </div>
            </div>
          </Field>

          <Field label="Address" error={errors.address}>
            <textarea
              rows={3}
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Street, area, city"
              className="w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-white px-[16px] py-[14px] text-[13px] leading-[1.5] text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]"
            />
          </Field>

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
              {submitting ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Add Hostel'}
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
      aria-labelledby="hostel-form-title"
      onClick={onCancel}
    >
      <div
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        {content}
      </div>
    </div>
  )
}
