import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import profileImg from '../assets/profileImg.png'
import { PROFILE_STORAGE_KEY, defaultProfile } from '../data/profileData'
import { APP_ROUTES } from '../constants/navigation'
import { logout, updateCurrentUserProfile } from '../services/authService'

function readProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return defaultProfile
    return { ...defaultProfile, ...JSON.parse(raw) }
  } catch {
    return defaultProfile
  }
}

export default function Profile() {
  const navigate = useNavigate()
  const [form, setForm] = useState(readProfile)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email'
    }
    if (!form.phone.trim()) next.phone = 'Phone is required'
    if (!form.city.trim()) next.city = 'City is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = (event) => {
    event.preventDefault()
    if (saving) return
    if (!validate()) return

    setSaving(true)
    const nextProfile = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      organization: form.organization.trim() || defaultProfile.organization,
      role: form.role.trim() || defaultProfile.role,
    }

    setTimeout(() => {
      const authResult = updateCurrentUserProfile({
        name: nextProfile.name,
        email: nextProfile.email,
      })
      if (!authResult.ok) {
        setSaving(false)
        if (authResult.field) {
          setErrors((prev) => ({ ...prev, [authResult.field]: authResult.error }))
        }
        setToast({
          id: Date.now(),
          message: authResult.error || 'Unable to update profile',
          type: 'error',
        })
        return
      }

      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile))
      window.dispatchEvent(new Event('hostel-markaz-profile-updated'))
      setForm(nextProfile)
      setSaving(false)
      setToast({ id: Date.now(), message: 'Profile updated successfully', type: 'success' })
    }, 250)
  }

  const handleLogout = () => {
    if (loggingOut) return
    setLoggingOut(true)
    logout()
    navigate(APP_ROUTES.login, { replace: true })
  }

  const inputClass =
    'h-[46px] w-full rounded-full border border-[#D0D5DD] bg-white px-[18px] text-[13px] font-medium text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]'

  return (
    <>
      <h1 className="mb-[20px] font-syne text-[28px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
        Profile
      </h1>

      <section className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="flex flex-wrap items-center gap-[14px] border-b border-[#EEF0F4] pb-[18px]">
          <img
            src={profileImg}
            alt={form.name}
            className="h-[64px] w-[64px] rounded-full object-cover"
          />
          <div>
            <p className="text-[18px] font-bold text-[#121212]">{form.name}</p>
            <p className="mt-[4px] text-[13px] text-[#667085]">{form.role}</p>
          </div>
        </div>

        <form className="mt-[20px]" onSubmit={handleSave}>
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                Full Name
              </label>
              <input
                className={inputClass}
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
              {errors.name ? <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.name}</p> : null}
            </div>
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                Email
              </label>
              <input
                className={inputClass}
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
              {errors.email ? (
                <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.email}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                Phone
              </label>
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
              {errors.phone ? (
                <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.phone}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                City
              </label>
              <input
                className={inputClass}
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
              />
              {errors.city ? <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.city}</p> : null}
            </div>
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                Organization
              </label>
              <input
                className={inputClass}
                value={form.organization}
                onChange={(e) => updateField('organization', e.target.value)}
              />
            </div>
            <div>
              <label className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
                Role
              </label>
              <input
                className={inputClass}
                value={form.role}
                onChange={(e) => updateField('role', e.target.value)}
              />
            </div>
          </div>

          <div className="mt-[22px] flex flex-wrap items-center justify-end gap-[10px]">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#D0D5DD] bg-white px-[20px] text-[13px] font-semibold text-[#344054] transition-colors hover:bg-[#F8FAFC] disabled:opacity-60"
            >
              {loggingOut ? 'Logging out...' : 'Logout'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#00265C] px-[22px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </section>

      <AppToast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
