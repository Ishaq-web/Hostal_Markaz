import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import CustomSelect from '../components/common/CustomSelect'
import PageBackHeader from '../components/common/PageBackHeader'
import { useLocalCollection } from '../hooks/useLocalCollection'
import { useHostels } from '../context/HostelsContext'
import {
  ADMIN_ALERT_AUDIENCES,
  ADMIN_ALERT_CATEGORIES,
  ADMIN_ALERT_PRIORITIES,
  ADMIN_ALERT_STATUS_OPTIONS,
  ADMIN_ALERTS_STORAGE_KEY,
  EMPTY_ADMIN_ALERT_FORM,
  SEED_ADMIN_ALERTS,
} from '../data/adminAlerts'
import {
  normalizeAdminAlertPayload,
  validateAdminAlertForm,
} from '../services/adminAlertService'
import { APP_ROUTES } from '../constants/navigation'

const inputClass =
  'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none placeholder:text-[#98A2B3] focus:border-[#00265C]'

const textareaClass =
  'w-full resize-none rounded-[16px] border border-[#D0D5DD] px-[16px] py-[14px] text-[13px] outline-none placeholder:text-[#98A2B3] focus:border-[#00265C]'

function Field({ label, error, children }) {
  return (
    <div className="min-w-0">
      <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">{label}</label>
      {children}
      {error ? <p className="mt-[6px] text-[12px] text-[#F04438]">{error}</p> : null}
    </div>
  )
}

export default function AdminAlertForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hostels } = useHostels()
  const { items, toast, clearToast, addItem, updateItem } = useLocalCollection(
    ADMIN_ALERTS_STORAGE_KEY,
    SEED_ADMIN_ALERTS,
  )
  const [form, setForm] = useState({
    ...EMPTY_ADMIN_ALERT_FORM,
    publishDate: new Date().toISOString().slice(0, 10),
    status: 'Published',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const existing = useMemo(
    () => (id ? items.find((row) => row.id === id) : null),
    [id, items],
  )
  const mode = id ? 'edit' : 'add'

  useEffect(() => {
    setErrors({})
    if (mode === 'edit' && existing) {
      setForm({
        title: existing.title || '',
        category: existing.category || 'General Alert',
        message: existing.message || '',
        targetAudience: existing.targetAudience || 'All Admins',
        targetHostelId: existing.targetHostelId || '',
        targetHostelName: existing.targetHostelName || '',
        targetAdminHostelId: existing.targetAdminHostelId || '',
        priority: existing.priority || 'Normal',
        publishDate: existing.publishDate || new Date().toISOString().slice(0, 10),
        status: existing.status || 'Draft',
      })
    } else if (mode === 'add') {
      setForm({
        ...EMPTY_ADMIN_ALERT_FORM,
        publishDate: new Date().toISOString().slice(0, 10),
        status: 'Published',
      })
    }
  }, [mode, existing])

  const hostelOptions = useMemo(
    () =>
      hostels
        .filter((h) => h.status !== 'Rejected')
        .map((h) => ({
          value: h.id,
          label: `${h.hostel || h.name || h.id}${h.admin ? ` · ${h.admin}` : ''}`,
        })),
    [hostels],
  )

  const update = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'targetAudience' && value !== 'Specific Hostel') {
        next.targetHostelId = ''
        next.targetHostelName = ''
        next.targetAdminHostelId = ''
      }
      return next
    })
    setErrors((prev) => ({ ...prev, [key]: '', targetHostelId: '' }))
  }

  if (mode === 'edit' && !existing) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] py-[28px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <h1 className="text-[22px] font-bold text-[#121212]">Alert not found</h1>
        <button
          type="button"
          onClick={() => navigate(APP_ROUTES.adminAlerts)}
          className="mt-[18px] inline-flex h-[42px] items-center rounded-full border border-[#121212] px-[18px] text-[13px] font-semibold"
        >
          Back to Admin Alerts
        </button>
      </div>
    )
  }

  const submit = (statusOverride) => {
    const payload = { ...form, status: statusOverride || form.status }
    const nextErrors = validateAdminAlertForm(payload)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setSubmitting(true)
    try {
      const normalized = normalizeAdminAlertPayload(payload, {
        existing: mode === 'edit' ? existing : null,
        list: items,
        hostels,
      })
      if (mode === 'edit') {
        updateItem(existing.id, normalized)
        navigate(APP_ROUTES.adminAlertDetails(existing.id))
      } else {
        const created = addItem(normalized)
        navigate(
          created?.id ? APP_ROUTES.adminAlertDetails(created.id) : APP_ROUTES.adminAlerts,
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        <PageBackHeader
          title={mode === 'edit' ? 'Edit Admin Alert' : 'Create Admin Alert'}
          backTo={APP_ROUTES.adminAlerts}
          onBack={() => navigate(APP_ROUTES.adminAlerts)}
        />
        <nav
          aria-label="Breadcrumb"
          className="-mt-[10px] mb-[10px] flex flex-wrap items-center gap-[6px] text-[12px] text-[#98A2B3]"
        >
          <Link to={APP_ROUTES.dashboard} className="hover:text-[#00265C]">
            Dashboard
          </Link>
          <span>/</span>
          <Link to={APP_ROUTES.adminAlerts} className="hover:text-[#00265C]">
            Admin Alerts
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#667085]">
            {mode === 'edit' ? 'Edit' : 'Create'}
          </span>
        </nav>
        <p className="mb-[8px] text-[13px] text-[#667085]">
          Send notices to all hostel admins, or target one specific hostel admin portal.
        </p>

        <form
          className="mt-[18px] flex flex-col gap-[14px]"
          onSubmit={(e) => {
            e.preventDefault()
            submit(form.status || 'Published')
          }}
        >
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <Field label="Alert Title" error={errors.title}>
              <input
                className={inputClass}
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="Enter title"
              />
            </Field>
            <Field label="Category" error={errors.category}>
              <CustomSelect
                value={form.category}
                onChange={(v) => update('category', v)}
                options={ADMIN_ALERT_CATEGORIES}
                size="lg"
                fullWidth
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Message" error={errors.message}>
                <textarea
                  rows={5}
                  className={textareaClass}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Write the alert message..."
                />
              </Field>
            </div>
            <Field label="Target Audience" error={errors.targetAudience}>
              <CustomSelect
                value={form.targetAudience}
                onChange={(v) => update('targetAudience', v)}
                options={ADMIN_ALERT_AUDIENCES}
                size="lg"
                fullWidth
              />
            </Field>
            <Field label="Priority" error={errors.priority}>
              <CustomSelect
                value={form.priority}
                onChange={(v) => update('priority', v)}
                options={ADMIN_ALERT_PRIORITIES}
                size="lg"
                fullWidth
              />
            </Field>
            {form.targetAudience === 'Specific Hostel' ? (
              <Field label="Select Hostel" error={errors.targetHostelId}>
                <CustomSelect
                  value={form.targetHostelId}
                  onChange={(v) => update('targetHostelId', v)}
                  options={hostelOptions}
                  size="lg"
                  fullWidth
                  searchable
                  placeholder="Search hostel"
                />
              </Field>
            ) : null}
            <Field label="Publish Date" error={errors.publishDate}>
              <input
                type="date"
                className={inputClass}
                value={form.publishDate}
                onChange={(e) => update('publishDate', e.target.value)}
              />
            </Field>
            <Field label="Status" error={errors.status}>
              <CustomSelect
                value={form.status}
                onChange={(v) => update('status', v)}
                options={ADMIN_ALERT_STATUS_OPTIONS}
                size="lg"
                fullWidth
              />
            </Field>
          </div>

          <div className="mt-[8px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.adminAlerts)}
              disabled={submitting}
              className="rounded-full border border-[#121212] px-[16px] py-[12px] text-[13px] font-semibold disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => submit('Draft')}
              className="rounded-full border border-[#E6EAF0] px-[16px] py-[12px] text-[13px] font-semibold text-[#344054] hover:border-[#00265C] hover:text-[#00265C] disabled:opacity-60"
            >
              Save as Draft
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => submit('Published')}
              className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Publish Alert'}
            </button>
          </div>
        </form>
      </div>
      <AppToast toast={toast} onClose={clearToast} />
    </>
  )
}
