import { parseHostelDate } from '../data/hostelsData'

export function formatCount(value) {
  const n = Number(value) || 0
  return n < 10 ? String(n).padStart(2, '0') : String(n)
}

export function formatChangePercent(current, previous) {
  const curr = Number(current) || 0
  const prev = Number(previous) || 0
  if (!prev) return curr > 0 ? '+100%' : '+00%'
  const delta = Math.round(((curr - prev) / prev) * 100)
  const abs = Math.min(Math.abs(delta), 99)
  return `${delta >= 0 ? '+' : '-'}${String(abs).padStart(2, '0')}%`
}

export function isNegativeChange(change = '') {
  return String(change).trim().startsWith('-')
}

function startOfMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function startOfPreviousMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1)
}

function endOfPreviousMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), 0, 23, 59, 59, 999)
}

/** Count items whose date falls in the current calendar month. */
export function countThisMonth(items = [], getDate = (row) => row.date || row.createdAt || row.updatedAt) {
  const start = startOfMonth()
  const now = new Date()
  return items.filter((row) => {
    const date = parseHostelDate(getDate(row))
    return date && date >= start && date <= now
  }).length
}

/** Count items whose date falls in the previous calendar month. */
export function countLastMonth(items = [], getDate = (row) => row.date || row.createdAt || row.updatedAt) {
  const start = startOfPreviousMonth()
  const end = endOfPreviousMonth()
  return items.filter((row) => {
    const date = parseHostelDate(getDate(row))
    return date && date >= start && date <= end
  }).length
}

/**
 * Month-over-month % for a filtered subset.
 * Uses "created/updated this month vs last month" when dates exist;
 * otherwise compares current count vs count excluding recent additions.
 */
export function monthOverMonthChange(
  items = [],
  predicate = () => true,
  getDate = (row) => row.updatedAt || row.createdAt || row.date,
) {
  const filtered = items.filter(predicate)
  const thisMonth = countThisMonth(filtered, getDate)
  const lastMonth = countLastMonth(filtered, getDate)

  if (thisMonth > 0 || lastMonth > 0) {
    return formatChangePercent(thisMonth, lastMonth || (thisMonth > 0 ? thisMonth : 0))
  }

  // Fallback: treat total as current and total-1 as previous baseline
  const total = filtered.length
  return formatChangePercent(total, Math.max(total - 1, 0))
}
