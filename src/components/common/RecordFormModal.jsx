import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CustomSelect from './CustomSelect'
import PageBackHeader from './PageBackHeader'

const EMPTY_VALUES = {}
const EMPTY_FIELDS = []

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

export default function RecordFormModal({
  open = true,
  asPage = false,
  title,
  description,
  fields = EMPTY_FIELDS,
  initialValues = EMPTY_VALUES,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  submitting = false,
  backTo,
  onCancel,
  onSubmit,
}) {
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const active = asPage || open

  const fieldResetKey = useMemo(
    () =>
      fields
        .map(
          (field) =>
            `${field.key}:${field.defaultValue ?? ''}:${(field.options || []).join('|')}`,
        )
        .join('||'),
    [fields],
  )

  const valuesResetKey = useMemo(
    () =>
      fields.map((field) => `${field.key}:${initialValues?.[field.key] ?? ''}`).join('||'),
    [fields, initialValues],
  )

  useEffect(() => {
    if (!active) return
    const next = {}
    fields.forEach((field) => {
      next[field.key] = initialValues?.[field.key] ?? field.defaultValue ?? ''
    })
    setForm(next)
    setErrors({})
  }, [active, fieldResetKey, valuesResetKey])

  if (!active) return null

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    fields.forEach((field) => {
      const value = String(form[field.key] ?? '').trim()
      if (field.required && !value) {
        next[field.key] = `${field.label} is required`
        return
      }
      if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        next[field.key] = 'Enter a valid email'
      }
      if (typeof field.validate === 'function') {
        const message = field.validate(value, form)
        if (message) next[field.key] = message
      }
    })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting) return
    if (!validate()) return

    const payload = {}
    fields.forEach((field) => {
      const raw = form[field.key]
      payload[field.key] =
        field.type === 'textarea' || field.type === 'text' || !field.type
          ? String(raw ?? '').trim()
          : raw
    })
    onSubmit?.(payload)
  }

  const body = (
    <>
      {asPage ? (
        <PageBackHeader title={title} backTo={backTo} onBack={onCancel} />
      ) : (
        <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
          {title}
        </h2>
      )}
      {description ? (
        <p className={`${asPage ? 'mt-[-8px] mb-[8px]' : 'mt-[8px]'} text-[13px] text-[#667085]`}>
          {description}
        </p>
      ) : null}

      <form className="mt-[20px] flex flex-col gap-[14px]" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          {fields.map((field) => (
            <div
              key={field.key}
              className={field.full || field.type === 'textarea' ? 'sm:col-span-2' : ''}
            >
              <Field label={field.label} error={errors[field.key]}>
                {field.type === 'select' ? (
                  <CustomSelect
                    value={form[field.key]}
                    onChange={(value) => updateField(field.key, value)}
                    options={field.options || []}
                    size="lg"
                    fullWidth
                    placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`}
                  />
                ) : field.type === 'textarea' ? (
                  <textarea
                    rows={field.rows || 3}
                    value={form[field.key] || ''}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-white px-[16px] py-[14px] text-[13px] leading-[1.5] text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]"
                  />
                ) : (
                  <input
                    className={inputClass}
                    type={field.inputType || 'text'}
                    value={form[field.key] || ''}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                  />
                )}
              </Field>
            </div>
          ))}
        </div>

        <div className="mt-[8px] grid grid-cols-2 gap-[12px]">
          {backTo && asPage ? (
            <Link
              to={backTo}
              className={`inline-flex items-center justify-center rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] ${
                submitting ? 'pointer-events-none opacity-60' : ''
              }`}
            >
              {cancelLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
          >
            {submitting ? 'Saving...' : submitLabel}
          </button>
        </div>
      </form>
    </>
  )

  if (asPage) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        {body}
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
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        {body}
      </div>
    </div>
  )
}
