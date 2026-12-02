import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  HOSTELS_STORAGE_KEY,
  computeHostelStats,
  initialHostelsList,
  normalizeHostel,
} from '../data/hostelsData'
import { DATA_EVENT, readCollection, writeCollection } from '../utils/localStore'

const HostelsContext = createContext(null)

function readStoredHostels() {
  const parsed = readCollection(HOSTELS_STORAGE_KEY, initialHostelsList)
  return parsed.map((row, _, list) => normalizeHostel(row, list))
}

export function HostelsProvider({ children }) {
  const [hostels, setHostels] = useState(readStoredHostels)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    writeCollection(HOSTELS_STORAGE_KEY, hostels)
  }, [hostels])

  useEffect(() => {
    const sync = (event) => {
      if (event?.detail?.key && event.detail.key !== HOSTELS_STORAGE_KEY) return
      const next = readStoredHostels()
      setHostels((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    const onStorage = (event) => {
      if (event.key && event.key !== HOSTELS_STORAGE_KEY) return
      setHostels(readStoredHostels())
    }
    window.addEventListener(DATA_EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(DATA_EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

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
