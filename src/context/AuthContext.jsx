import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  AUTH_EVENT,
  getCurrentUser,
  getSession,
  isAuthenticated as checkAuth,
  login as loginService,
  logout as logoutService,
} from '../services/authService'
import { APP_ROLE, ROLES } from '../constants/roles'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())
  const [session, setSession] = useState(() => getSession())
  const [loading, setLoading] = useState(true)

  const refresh = () => {
    setUser(getCurrentUser())
    setSession(getSession())
  }

  useEffect(() => {
    refresh()
    setLoading(false)
    const onAuth = () => refresh()
    window.addEventListener(AUTH_EVENT, onAuth)
    window.addEventListener('storage', onAuth)
    return () => {
      window.removeEventListener(AUTH_EVENT, onAuth)
      window.removeEventListener('storage', onAuth)
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      session,
      role: session?.role || user?.role || APP_ROLE,
      isAuthenticated: checkAuth(),
      loading,
      login: (payload) => {
        const result = loginService(payload)
        if (result.ok) refresh()
        return result
      },
      logout: () => {
        logoutService()
        refresh()
      },
      hasRole: (role) => (session?.role || user?.role || APP_ROLE) === role,
      isSuperAdmin: () =>
        (session?.role || user?.role || APP_ROLE) === ROLES.SUPER_ADMIN,
    }),
    [user, session, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
