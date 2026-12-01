import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppToast from '../components/common/AppToast'
import PasswordField, { authInputClass } from '../components/auth/PasswordField'
import { APP_ROUTES } from '../constants/navigation'
import { getCurrentUser, isValidEmail, signup } from '../services/authService'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (getCurrentUser()) {
      navigate(APP_ROUTES.dashboard, { replace: true })
    }
  }, [navigate])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
    setFormError('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email'
    if (!form.password) next.password = 'Password is required'
    else if (form.password.length < 6) next.password = 'Password must be at least 6 characters'
    if (!form.confirmPassword) next.confirmPassword = 'Confirm your password'
    else if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (submitting) return
    setFormError('')
    if (!validate()) return

    setSubmitting(true)
    window.setTimeout(() => {
      const result = signup({
        name: form.name,
        email: form.email,
        password: form.password,
      })
      setSubmitting(false)

      if (!result.ok) {
        if (result.field) {
          setErrors({ [result.field]: result.error })
        } else {
          setFormError(result.error || 'Unable to create account')
        }
        return
      }

      navigate(APP_ROUTES.login, {
        replace: true,
        state: { message: 'Account created successfully. Please log in.' },
      })
    }, 280)
  }

  return (
    <>
      <section className="rounded-[28px] bg-white px-[22px] pt-[26px] pb-[24px] font-syne shadow-[0_16px_40px_rgba(16,24,40,0.08)] sm:px-[28px] sm:pt-[30px] sm:pb-[28px]">
        <div className="mb-[22px] text-center">
          <h1 className="text-[26px] leading-none font-bold tracking-[-0.03em] text-[#121212] sm:text-[28px]">
            Create account
          </h1>
          <p className="mt-[10px] text-[13px] text-[#667085]">
            Join Hostel Markaz and manage your hostel operations in one place.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-[14px]">
          <div>
            <label htmlFor="signup-name" className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Your full name"
              autoComplete="name"
              className={`${authInputClass} ${errors.name ? 'border-[#F04438]' : ''}`}
            />
            {errors.name ? <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.name}</p> : null}
          </div>

          <div>
            <label htmlFor="signup-email" className="mb-[8px] block text-[13px] font-semibold text-[#121212]">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className={`${authInputClass} ${errors.email ? 'border-[#F04438]' : ''}`}
            />
            {errors.email ? <p className="mt-[6px] text-[12px] text-[#F04438]">{errors.email}</p> : null}
          </div>

          <PasswordField
            id="signup-password"
            label="Password"
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            error={errors.password}
            autoComplete="new-password"
            placeholder="Create a password"
          />

          <PasswordField
            id="signup-confirm-password"
            label="Confirm Password"
            value={form.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
            error={errors.confirmPassword}
            autoComplete="new-password"
            placeholder="Re-enter password"
          />

          {formError ? (
            <p className="rounded-[12px] border border-[#F04438] bg-[#FDECEC] px-[12px] py-[10px] text-[12px] font-medium text-[#B42318]">
              {formError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="mt-[6px] inline-flex h-[46px] w-full items-center justify-center rounded-full bg-[#00265C] text-[14px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="mt-[18px] text-center text-[13px] text-[#667085]">
          Already have an account?{' '}
          <Link
            to={APP_ROUTES.login}
            className="font-semibold text-[#00265C] transition-opacity hover:opacity-80"
          >
            Login
          </Link>
        </p>
      </section>

      <AppToast
        toast={toast}
        onClose={() => setToast(null)}
        className="top-[24px] right-[16px] sm:right-[24px]"
      />
    </>
  )
}
