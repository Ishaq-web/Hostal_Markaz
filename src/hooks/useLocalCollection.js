import { useCallback, useEffect, useMemo, useState } from 'react'
import { DATA_EVENT, readCollection, writeCollection } from '../utils/localStore'

export function useLocalCollection(storageKey, seed = []) {
  const [items, setItems] = useState(() => readCollection(storageKey, seed))
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const current = localStorage.getItem(storageKey)
    const next = JSON.stringify(items)
    if (current === next) return
    writeCollection(storageKey, items)
  }, [items, storageKey])

  useEffect(() => {
    const apply = () => {
      const next = readCollection(storageKey, seed)
      setItems((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    const sync = (event) => {
      if (event?.detail?.key && event.detail.key !== storageKey) return
      apply()
    }
    const onStorage = (event) => {
      if (event.key && event.key !== storageKey) return
      apply()
    }
    window.addEventListener(DATA_EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(DATA_EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [storageKey, seed])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  const addItem = useCallback(
    (item) => {
      setItems((prev) => [item, ...prev])
      showToast('Saved successfully')
      return item
    },
    [showToast],
  )

  const updateItem = useCallback(
    (id, patch) => {
      setItems((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, ...patch, updatedAt: new Date().toISOString() } : row,
        ),
      )
      showToast('Updated successfully')
    },
    [showToast],
  )

  const removeItem = useCallback(
    (id) => {
      setItems((prev) => prev.filter((row) => row.id !== id))
      showToast('Deleted successfully')
    },
    [showToast],
  )

  const getById = useCallback((id) => items.find((row) => row.id === id) || null, [items])

  return useMemo(
    () => ({
      items,
      setItems,
      toast,
      showToast,
      clearToast: () => setToast(null),
      addItem,
      updateItem,
      removeItem,
      getById,
    }),
    [items, toast, showToast, addItem, updateItem, removeItem, getById],
  )
}
