import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import {
  ACTIVITY_OPTIONS,
  PLAN_OPTIONS,
  STATUS_OPTIONS,
  formatHostelDate,
} from '../../data/hostelsData'

const EMPTY_FORM = {
  hostel: '',
  admin: '',
  city: '',
  email: '',
  phone: '',
  address: '',
  plan: 'Standard',
  status: 'Pending',
  activity: 'Active',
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

const selectClass = `${inputClass} appearance-none pr-[42px]`

export default function HostelFormModal({
  open,
  mode = 'add',
  initialValues = null,
  submitting = false,
  onCancel,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) return
    setErrors({})
    if (mode === 'edit' && initialValues) {
      setForm({
        hostel: initialValues.hostel || '',
        admin: initialValues.admin || '',
        city: initialValues.city || '',
        email: initialValues.email || '',
        phone: initialValues.phone || '',
        address: initialValues.address || '',
        plan: initialValues.plan || 'Standard',
        status: initialValues.status || 'Pending',
        activity: initialValues.activity || 'Active',
      })
    } else {
      setForm(EMPTY_FORM)
    }
  }, [open, mode, initialValues])

  if (!open) return null

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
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
    if (!form.address.trim()) next.address = 'Address is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting) return
    if (!validate()) return

    onSubmit({
      ...form,
      hostel: form.hostel.trim(),
      admin: form.admin.trim(),
      city: form.city.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      date: mode === 'add' ? formatHostelDate(new Date()) : initialValues?.date,
    })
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
        <h2
          id="hostel-form-title"
          className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
        >
          {mode === 'edit' ? 'Edit Hostel' : 'Add New Hostel'}
        </h2>
        <p className="mt-[8px] text-[13px] text-[#667085]">
          {mode === 'edit'
            ? 'Update hostel information and save your changes.'
            : 'Fill in the hostel details to add it to the list.'}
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
            <Field label="Plan" error={errors.plan}>
              <div className="relative">
                <select
                  className={selectClass}
                  value={form.plan}
                  onChange={(e) => updateField('plan', e.target.value)}
                >
                  {PLAN_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute top-1/2 right-[16px] -translate-y-1/2 text-[#667085]"
                />
              </div>
            </Field>
            <Field label="Status" error={errors.status}>
              <div className="relative">
                <select
                  className={selectClass}
                  value={form.status}
                  onChange={(e) => updateField('status', e.target.value)}
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute top-1/2 right-[16px] -translate-y-1/2 text-[#667085]"
                />
              </div>
            </Field>
            <Field label="Activity" error={errors.activity}>
              <div className="relative">
                <select
                  className={selectClass}
                  value={form.activity}
                  onChange={(e) => updateField('activity', e.target.value)}
                >
                  {ACTIVITY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute top-1/2 right-[16px] -translate-y-1/2 text-[#667085]"
                />
              </div>
            </Field>
          </div>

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
            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
            >
              {submitting ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Add Hostel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
