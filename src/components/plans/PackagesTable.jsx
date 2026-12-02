import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Power,
  Trash2,
  UserPlus,
  ArrowUpDown,
} from 'lucide-react'
import FilterSelect from '../approvals/FilterSelect'
import StatusBadge from '../common/StatusBadge'
import { APP_ROUTES } from '../../constants/navigation'
import {
  DURATION_FILTERS,
  PAGE_SIZE,
  STATUS_FILTERS,
  enrichPackageRow,
} from '../../data/plansData'

function getPageItems(currentPage, totalPages) {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const items = [1]
  if (currentPage > 3) items.push('...')
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)
  for (let page = start; page <= end; page += 1) items.push(page)
  if (currentPage < totalPages - 2) items.push('...')
  items.push(totalPages)
  return items
}

export default function PackagesTable({
  packages = [],
  subscriptions = [],
  search = '',
  onDelete,
  onToggleStatus,
  onAssign,
}) {
  const [page, setPage] = useState(1)
  const [durationFilter, setDurationFilter] = useState('Duration')
  const [statusFilter, setStatusFilter] = useState('Status')
  const [sortKey, setSortKey] = useState('createdAt')
  const [sortDir, setSortDir] = useState('desc')

  const query = search.trim().toLowerCase()

  const enriched = useMemo(
    () => packages.map((pkg) => enrichPackageRow(pkg, subscriptions)),
    [packages, subscriptions],
  )

  const filteredRows = useMemo(() => {
    const rows = enriched.filter((row) => {
      const matchesSearch =
        !query ||
        row.name?.toLowerCase().includes(query) ||
        row.id?.toLowerCase().includes(query) ||
        row.code?.toLowerCase().includes(query) ||
        row.type?.toLowerCase().includes(query)

      const matchesDuration =
        durationFilter === 'Duration' || row.durationType === durationFilter
      const matchesStatus = statusFilter === 'Status' || row.status === statusFilter
      return matchesSearch && matchesDuration && matchesStatus
    })

    const sorted = [...rows].sort((a, b) => {
      let left
      let right
      if (sortKey === 'price' || sortKey === 'finalPrice') {
        left = Number(a[sortKey]) || 0
        right = Number(b[sortKey]) || 0
      } else if (sortKey === 'name') {
        left = String(a.name || '').toLowerCase()
        right = String(b.name || '').toLowerCase()
      } else {
        left = new Date(a.createdAt || 0).getTime()
        right = new Date(b.createdAt || 0).getTime()
      }
      if (left < right) return sortDir === 'asc' ? -1 : 1
      if (left > right) return sortDir === 'asc' ? 1 : -1
      return 0
    })

    return sorted
  }, [enriched, query, durationFilter, statusFilter, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))

  useEffect(() => {
    setPage(1)
  }, [query, durationFilter, statusFilter, sortKey, sortDir])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleRows = filteredRows.slice(startIndex, startIndex + PAGE_SIZE)
  const showingFrom = filteredRows.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + visibleRows.length, filteredRows.length)
  const pageItems = getPageItems(currentPage, totalPages)

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir(key === 'name' ? 'asc' : 'desc')
    }
  }

  const gridCols =
    '0.9fr 1.3fr 0.85fr 0.9fr 0.9fr 0.7fr 0.95fr 0.85fr 0.8fr 1fr 1.15fr'

  return (
    <div className="mt-[22px] font-syne">
      <div className="mb-[14px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-bricolage text-[32px] font-medium text-[#121212]">
          Packages List
        </h2>
        <div className="flex flex-wrap items-center gap-[10px]">
          <FilterSelect
            value={durationFilter}
            onChange={(value) => {
              setDurationFilter(value)
              setPage(1)
            }}
            options={DURATION_FILTERS}
          />
          <FilterSelect
            value={statusFilter}
            onChange={(value) => {
              setStatusFilter(value)
              setPage(1)
            }}
            options={STATUS_FILTERS}
          />
          <button
            type="button"
            onClick={() => toggleSort('name')}
            className="inline-flex h-[30px] items-center gap-1 rounded-full border border-[#E6EAF0] bg-white px-[12px] text-[12px] font-medium text-[#667085] hover:border-[#00265C] hover:text-[#00265C]"
          >
            <ArrowUpDown size={13} />
            Name
          </button>
          <button
            type="button"
            onClick={() => toggleSort('finalPrice')}
            className="inline-flex h-[30px] items-center gap-1 rounded-full border border-[#E6EAF0] bg-white px-[12px] text-[12px] font-medium text-[#667085] hover:border-[#00265C] hover:text-[#00265C]"
          >
            <ArrowUpDown size={13} />
            Price
          </button>
          <button
            type="button"
            onClick={() => toggleSort('createdAt')}
            className="inline-flex h-[30px] items-center gap-1 rounded-full border border-[#E6EAF0] bg-white px-[12px] text-[12px] font-medium text-[#667085] hover:border-[#00265C] hover:text-[#00265C]"
          >
            <ArrowUpDown size={13} />
            Date
          </button>
        </div>
      </div>

      <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="overflow-x-auto px-[18px] pt-[18px] pb-[10px]">
          <div
            className="mb-[10px] hidden min-w-[1180px] gap-3 px-[16px] md:grid"
            style={{ gridTemplateColumns: gridCols }}
          >
            {[
              'Package ID',
              'Package Name',
              'Type',
              'Duration',
              'Price',
              'Discount',
              'Final Price',
              'Assigned',
              'Status',
              'Created',
              'Actions',
            ].map((label) => (
              <span
                key={label}
                className={`text-[12px] font-medium text-[#98A2B3] ${
                  label === 'Actions' ? 'text-right' : ''
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="flex min-w-[1180px] flex-col gap-[10px]">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid items-center gap-3 rounded-[14px] border border-[#E8EAF0] bg-transparent px-[16px] py-[14px]"
                style={{ gridTemplateColumns: gridCols }}
              >
                <span className="truncate font-sans text-[13px] font-medium text-[#121212]">
                  {row.id}
                </span>
                <span className="truncate text-[13px] font-medium text-[#121212]">{row.name}</span>
                <span className="truncate text-[13px] text-[#667085]">{row.type}</span>
                <span className="truncate text-[13px] text-[#667085]">{row.durationLabel}</span>
                <span className="truncate text-[13px] text-[#667085]">{row.priceLabel}</span>
                <span className="truncate text-[13px] text-[#667085]">{row.discountLabel}</span>
                <span className="truncate text-[13px] font-medium text-[#121212]">
                  {row.finalPriceLabel}
                </span>
                <span className="truncate text-[13px] text-[#667085]">{row.assignedLabel}</span>
                <div>
                  <StatusBadge status={row.status} />
                </div>
                <span className="truncate font-sans text-[13px] text-[#667085]">
                  {row.createdLabel}
                </span>
                <div className="flex items-center justify-end gap-[8px]">
                  <Link
                    to={APP_ROUTES.packageDetails(row.id)}
                    title="View Details"
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                  >
                    <Eye size={15} strokeWidth={1.8} />
                  </Link>
                  <Link
                    to={APP_ROUTES.packageEdit(row.id)}
                    title="Edit Package"
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                  >
                    <Pencil size={15} strokeWidth={1.8} />
                  </Link>
                  <button
                    type="button"
                    title="Assign Package"
                    onClick={() => onAssign?.(row)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
                  >
                    <UserPlus size={15} strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    title={row.status === 'Active' ? 'Deactivate' : 'Activate'}
                    onClick={() => onToggleStatus?.(row)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#12B76A] hover:text-[#12B76A]"
                  >
                    <Power size={15} strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    title="Delete Package"
                    onClick={() => onDelete?.(row)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                  >
                    <Trash2 size={15} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            ))}

            {visibleRows.length === 0 && (
              <div className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[16px] py-[28px] text-center text-[13px] text-[#98A2B3]">
                No packages found
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#EEF0F4] px-[22px] py-[16px] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[13px] text-[#667085]">
            Showing {showingFrom} - {showingTo} of {filteredRows.length}
          </p>
          <div className="flex items-center gap-[6px]">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] border border-[#E6EAF0] text-[#667085] disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {pageItems.map((item, index) =>
              item === '...' ? (
                <span key={`e-${index}`} className="px-[4px] text-[13px] text-[#667085]">
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPage(item)}
                  className={`flex h-[34px] min-w-[34px] items-center justify-center rounded-[8px] px-[8px] font-sans text-[13px] font-semibold transition-colors ${
                    item === currentPage
                      ? 'bg-[#00265C] text-white'
                      : 'border border-[#E6EAF0] bg-white text-[#667085] hover:border-[#00265C]'
                  }`}
                >
                  {item}
                </button>
              ),
            )}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] border border-[#E6EAF0] text-[#667085] disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
