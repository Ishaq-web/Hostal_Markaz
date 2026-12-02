import { useEffect, useState } from 'react'
import { DATA_EVENT, readCollection } from '../utils/localStore'

/** Read-only live view of a localStorage collection (for dashboards / cross-page sync). */
export function useStoredCollection(storageKey, seed = []) {
  const [items, setItems] = useState(() => readCollection(storageKey, seed))

  useEffect(() => {
    const apply = () => {
      const next = readCollection(storageKey, seed)
      setItems((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    const refresh = (event) => {
      if (event?.detail?.key && event.detail.key !== storageKey) return
      apply()
    }
    const onStorage = (event) => {
      if (event.key && event.key !== storageKey) return
      apply()
    }
    window.addEventListener(DATA_EVENT, refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(DATA_EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [storageKey, seed])

  return items
}
