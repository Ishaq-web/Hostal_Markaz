/**
 * DEMO authentication only for Super Admin.
 * Not production-secure: credentials live in localStorage for frontend development.
 * Production must use a backend API with hashed passwords and HTTP-only cookies / secure tokens.
 * Super Admin accounts must be provisioned via secure initial setup — never public signup.
 */

import { PROFILE_STORAGE_KEY, defaultProfile } from '../data/profileData'
import { APP_ROLE, ROLES } from '../constants/roles'

export const USERS_STORAGE_KEY = 'hostel-markaz-users-v1'
export const SESSION_STORAGE_KEY = 'hostel-markaz-session-v1'
export const RESET_STORAGE_KEY = 'hostel-markaz-super-admin-reset-v1'
export const AUTH_EVENT = 'hostel-markaz-auth-updated'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const DEMO_USER = {
  id: 'user-demo-001',
  name: defaultProfile.name,
  email: defaultProfile.email.toLowerCase(),
  // Demo only — never store plaintext passwords in production.
  password: 'Admin@123',
  role: ROLES.SUPER_ADMIN,
  createdAt: '2026-01-01T00:00:00.000Z',
}

function emitAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT))
}

function readJson(storage, key, fallback) {
  try {
    const raw = storage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase()
}

function publicUser(user) {
  if (!user) return null
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || ROLES.SUPER_ADMIN,
    createdAt: user.createdAt,
  }
}

function ensureSeedUsers(users) {
  if (!Array.isArray(users) || users.length === 0) {
    return [DEMO_USER]
  }
  const next = users.map((user) => ({
    ...user,
    role: user.role || ROLES.SUPER_ADMIN,
  }))
  const hasDemo = next.some((user) => normalizeEmail(user.email) === DEMO_USER.email)
  return hasDemo ? next : [DEMO_USER, ...next]
}

export function getUsers() {
  const users = readJson(localStorage, USERS_STORAGE_KEY, null)
  const next = ensureSeedUsers(users)
  if (JSON.stringify(users) !== JSON.stringify(next)) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(next))
  }
  return next
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

function getSessionStore(remember) {
  return remember ? localStorage : sessionStorage
}

function clearSessionStores() {
  localStorage.removeItem(SESSION_STORAGE_KEY)
  sessionStorage.removeItem(SESSION_STORAGE_KEY)
}

export function getSession() {
  const localSession = readJson(localStorage, SESSION_STORAGE_KEY, null)
  if (localSession?.userId) return { ...localSession, remember: true }
  const tempSession = readJson(sessionStorage, SESSION_STORAGE_KEY, null)
  if (tempSession?.userId) return { ...tempSession, remember: false }
  return null
}

function writeSession(user, remember) {
  clearSessionStores()
  const payload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role || APP_ROLE,
    loggedInAt: new Date().toISOString(),
  }
  getSessionStore(remember).setItem(SESSION_STORAGE_KEY, JSON.stringify(payload))
}

function syncProfileFromUser(user) {
  const existing = readJson(localStorage, PROFILE_STORAGE_KEY, {})
  const nextProfile = {
    ...defaultProfile,
    ...existing,
    name: user.name,
    email: user.email,
  }
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile))
  window.dispatchEvent(new Event('hostel-markaz-profile-updated'))
}

export function isValidEmail(email) {
  return EMAIL_RE.test(String(email || '').trim())
}

export function getCurrentUser() {
  const session = getSession()
  if (!session?.userId) return null
  if (session.role && session.role !== ROLES.SUPER_ADMIN) {
    clearSessionStores()
    return null
  }
  const users = getUsers()
  const user = users.find((item) => item.id === session.userId)
  if (!user || (user.role && user.role !== ROLES.SUPER_ADMIN)) return null
  return publicUser(user)
}

export function isAuthenticated() {
  return Boolean(getCurrentUser())
}

/**
 * Public signup is disabled. Super Admin accounts must be created via secure backend setup.
 * Kept as a no-op denial for any leftover callers.
 */
export function signup() {
  return {
    ok: false,
    error: 'Public signup is disabled. Super Admin accounts are provisioned securely.',
  }
}

export function login({ email, password, remember = true }) {
  const normalizedEmail = normalizeEmail(email)
  const trimmedPassword = String(password || '')

  if (!normalizedEmail) {
    return { ok: false, error: 'Email is required', field: 'email' }
  }
  if (!isValidEmail(normalizedEmail)) {
    return { ok: false, error: 'Enter a valid email', field: 'email' }
  }
  if (!trimmedPassword) {
    return { ok: false, error: 'Password is required', field: 'password' }
  }

  const users = getUsers()
  const user = users.find((item) => normalizeEmail(item.email) === normalizedEmail)

  if (!user) {
    return { ok: false, error: 'No Super Admin account found with this email', field: 'email' }
  }
  if ((user.role || ROLES.SUPER_ADMIN) !== ROLES.SUPER_ADMIN) {
    return { ok: false, error: 'Unauthorized role for Super Admin panel' }
  }
  if (user.password !== trimmedPassword) {
    return { ok: false, error: 'Incorrect password', field: 'password' }
  }

  writeSession(user, Boolean(remember))
  syncProfileFromUser(user)
  emitAuthChange()

  return { ok: true, user: publicUser(user) }
}

export function requestPasswordReset(email) {
  const normalizedEmail = normalizeEmail(email)
  if (!normalizedEmail || !isValidEmail(normalizedEmail)) {
    return { ok: false, error: 'Enter a valid email' }
  }

  const users = getUsers()
  const user = users.find((item) => normalizeEmail(item.email) === normalizedEmail)
  // Always return success-looking response to avoid account enumeration in real systems.
  const token = `sa-reset-${Date.now().toString(36)}`
  if (user) {
    localStorage.setItem(
      RESET_STORAGE_KEY,
      JSON.stringify({
        token,
        email: user.email,
        expiresAt: Date.now() + 1000 * 60 * 30,
      }),
    )
  }

  return {
    ok: true,
    // Demo only — production must email a secure one-time link.
    demoToken: user ? token : null,
    message:
      'If this email is registered, a password reset link would be sent. Demo reset UI is available when the account exists.',
  }
}

export function resetPasswordWithToken({ token, password }) {
  const trimmedPassword = String(password || '')
  if (!token) return { ok: false, error: 'Reset token is required' }
  if (trimmedPassword.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters', field: 'password' }
  }

  const payload = readJson(localStorage, RESET_STORAGE_KEY, null)
  if (!payload?.token || payload.token !== token) {
    return { ok: false, error: 'Invalid or expired reset token' }
  }
  if (payload.expiresAt && Date.now() > payload.expiresAt) {
    localStorage.removeItem(RESET_STORAGE_KEY)
    return { ok: false, error: 'Reset token has expired' }
  }

  const users = getUsers()
  const index = users.findIndex((item) => normalizeEmail(item.email) === normalizeEmail(payload.email))
  if (index < 0) return { ok: false, error: 'Account not found' }

  const next = [...users]
  next[index] = { ...next[index], password: trimmedPassword }
  saveUsers(next)
  localStorage.removeItem(RESET_STORAGE_KEY)

  return { ok: true }
}

export function logout() {
  clearSessionStores()
  emitAuthChange()
}

/** Keep auth user + active session in sync when the Profile page is saved. */
export function updateCurrentUserProfile({ name, email }) {
  const session = getSession()
  if (!session?.userId) {
    return { ok: false, error: 'No active session' }
  }

  const nextName = String(name || '').trim()
  const nextEmail = normalizeEmail(email)
  if (!nextName) return { ok: false, error: 'Name is required', field: 'name' }
  if (!nextEmail || !isValidEmail(nextEmail)) {
    return { ok: false, error: 'Enter a valid email', field: 'email' }
  }

  const users = getUsers()
  const index = users.findIndex((item) => item.id === session.userId)
  if (index < 0) return { ok: false, error: 'Account not found' }

  const emailTaken = users.some(
    (item, itemIndex) =>
      itemIndex !== index && normalizeEmail(item.email) === nextEmail,
  )
  if (emailTaken) {
    return { ok: false, error: 'Email is already in use', field: 'email' }
  }

  const nextUsers = [...users]
  nextUsers[index] = {
    ...nextUsers[index],
    name: nextName,
    email: nextEmail,
  }
  saveUsers(nextUsers)
  writeSession(nextUsers[index], Boolean(session.remember))
  syncProfileFromUser(nextUsers[index])
  emitAuthChange()

  return { ok: true, user: publicUser(nextUsers[index]) }
}
