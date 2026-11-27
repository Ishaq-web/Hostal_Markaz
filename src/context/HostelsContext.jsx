import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  HOSTELS_STORAGE_KEY,
  computeHostelStats,
  initialHostelsList,
  normalizeHostel,
} from '../data/hostelsData'

const HostelsContext = createContext(null)

function readStoredHostels() {
  try {
    const raw = localStorage.getItem(HOSTELS_STORAGE_KEY)
    if (!raw) return initialHostelsList.map((row) => normalizeHostel(row, initialHostelsList))
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return initialHostelsList.map((row) => normalizeHostel(row, initialHostelsList))
    }
    return parsed.map((row, _, list) => normalizeHostel(row, list))
  } catch {
    return initialHostelsList.map((row) => normalizeHostel(row, initialHostelsList))
  }
}

export function HostelsProvider({ children }) {
  const [hostels, setHostels] = useState(readStoredHostels)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(HOSTELS_STORAGE_KEY, JSON.stringify(hostels))
  }, [hostels])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  const addHostel = useCallback(
    (payload) => {
      let created = null
      setHostels((prev) => {
        created = normalizeHostel(
          {
            ...payload,
            date: payload.date,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          prev,
        )
        return [created, ...prev]
      })
      showToast('Hostel added successfully')
      return created
    },
    [showToast],
  )

  const updateHostel = useCallback(
    (id, payload) => {
      let updated = null
      setHostels((prev) =>
        prev.map((row) => {
          if (row.id !== id) return row
          updated = normalizeHostel(
            {
              ...row,
              ...payload,
              id: row.id,
              createdAt: row.createdAt,
              updatedAt: new Date().toISOString(),
            },
            prev,
          )
          return updated
        }),
      )
      showToast('Hostel updated successfully')
      return updated
    },
    [showToast],
  )

  const deleteHostel = useCallback(
    (id) => {
      setHostels((prev) => prev.filter((row) => row.id !== id))
      showToast('Hostel deleted successfully')
    },
    [showToast],
  )

  const getHostelById = useCallback(
    (id) => hostels.find((row) => row.id === id) || null,
    [hostels],
  )

  const stats = useMemo(() => computeHostelStats(hostels), [hostels])

  const value = useMemo(
    () => ({
      hostels,
      stats,
      toast,
      showToast,
      clearToast: () => setToast(null),
      addHostel,
      updateHostel,
      deleteHostel,
      getHostelById,
    }),
    [hostels, stats, toast, showToast, addHostel, updateHostel, deleteHostel, getHostelById],
  )

  return <HostelsContext.Provider value={value}>{children}</HostelsContext.Provider>
}

export function useHostels() {
  const context = useContext(HostelsContext)
  if (!context) {
    throw new Error('useHostels must be used within HostelsProvider')
  }
  return context
}
