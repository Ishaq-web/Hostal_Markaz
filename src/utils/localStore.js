export const DATA_EVENT = 'hostel-markaz-data-updated'

export function readCollection(storageKey, seed = []) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return Array.isArray(seed) ? [...seed] : []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : Array.isArray(seed) ? [...seed] : []
  } catch {
    return Array.isArray(seed) ? [...seed] : []
  }
}

export function writeCollection(storageKey, items) {
  localStorage.setItem(storageKey, JSON.stringify(items))
  window.dispatchEvent(
    new CustomEvent(DATA_EVENT, {
      detail: { key: storageKey },
    }),
  )
  window.dispatchEvent(new CustomEvent(`${storageKey}-updated`))
}

export function upsertById(storageKey, seed, item) {
  const items = readCollection(storageKey, seed)
  const index = items.findIndex((row) => row.id === item.id)
  let next
  if (index >= 0) {
    next = [...items]
    next[index] = { ...next[index], ...item, updatedAt: new Date().toISOString() }
  } else {
    next = [item, ...items]
  }
  writeCollection(storageKey, next)
  return next
}

export function patchById(storageKey, seed, id, patch) {
  const items = readCollection(storageKey, seed)
  const next = items.map((row) =>
    row.id === id ? { ...row, ...patch, updatedAt: new Date().toISOString() } : row,
  )
  writeCollection(storageKey, next)
  return next
}

export function removeById(storageKey, seed, id) {
  const items = readCollection(storageKey, seed).filter((row) => row.id !== id)
  writeCollection(storageKey, items)
  return items
}

export function createSequentialId(prefix, existing = [], digits = 4) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`, 'i')
  const max = existing.reduce((highest, row) => {
    const match = String(row.id || '').match(pattern)
    const num = match ? Number(match[1]) : 0
    return Math.max(highest, num)
  }, 1000)
  return `${prefix}-${String(max + 1).padStart(digits, '0')}`
}
