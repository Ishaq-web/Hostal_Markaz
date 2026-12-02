import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import FilterSelect from '../approvals/FilterSelect'
import { APP_ROUTES } from '../../constants/navigation'
import {
  DATE_FILTERS,
  PLAN_FILTERS,
  STATUS_FILTERS,
  PAGE_SIZE,
  matchesDateFilter,
} from '../../data/hostelsData'
import { useHostels } from '../../context/HostelsContext'
import { useStoredCollection } from '../../hooks/useStoredCollection'
import { PLANS_STORAGE_KEY, initialPackages } from '../../data/plansData'

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
    Approved: 'bg-[#EAF8F0] text-[#12B76A]',
    Rejected: 'bg-[#FDECEC] text-[#F04438]',
  }

  return (
    <span
      className={`inline-flex rounded-full px-[12px] py-[4px] text-[12px] font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  )
}

function getPageItems(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const items = [1]
  if (currentPage > 3) items.push('...')

  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)
  for (let page = start; page <= end; page += 1) {
    items.push(page)
  }

  if (currentPage < totalPages - 2) items.push('...')
  items.push(totalPages)
  return items
}

export default function HostelsListTable({
  search = '',
  onDelete,
}) {
  const { hostels } = useHostels()
  const packages = useStoredCollection(PLANS_STORAGE_KEY, initialPackages)
  const [dateFilter, setDateFilter] = useState('Date')
  const [planFilter, setPlanFilter] = useState('Plan')
  const [statusFilter, setStatusFilter] = useState('Status')
  const [page, setPage] = useState(1)

  const planFilters = useMemo(() => {
    const fromPackages = packages.map((pkg) => pkg.name).filter(Boolean)
    const fromHostels = hostels.map((row) => row.plan).filter(Boolean)
    return ['Plan', ...Array.from(new Set([...PLAN_FILTERS.slice(1), ...fromPackages, ...fromHostels]))]
  }, [packages, hostels])

  const query = search.trim().toLowerCase()

  const filteredRows = useMemo(() => {
    return hostels.filter((row) => {
      const matchesSearch =
        !query ||
        row.hostel.toLowerCase().includes(query) ||
        row.admin.toLowerCase().includes(query) ||
        row.city.toLowerCase().includes(query) ||
        row.id.toLowerCase().includes(query) ||
        row.email?.toLowerCase().includes(query)
      const matchesPlan = planFilter === 'Plan' || row.plan === planFilter
      const matchesStatus = statusFilter === 'Status' || row.status === statusFilter
      const matchesDate = matchesDateFilter(row.date || row.createdAt, dateFilter)
      return matchesSearch && matchesPlan && matchesStatus && matchesDate
    })
  }, [hostels, query, planFilter, statusFilter, dateFilter])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))

  useEffect(() => {
    setPage(1)
  }, [query, planFilter, statusFilter, dateFilter])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleRows = filteredRows.slice(startIndex, startIndex + PAGE_SIZE)
  const showingFrom = filteredRows.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + visibleRows.length, filteredRows.length)
  const pageItems = getPageItems(currentPage, totalPages)

  return (
    <div className="mt-[22px] font-syne">
      <div className="mb-[14px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-bricolage text-[32px] font-medium text-[#121212]">
          Hostels List
        </h2>

        <div className="flex flex-wrap items-center gap-[10px]">
          <FilterSelect
            value={dateFilter}
            onChange={(value) => {
              setDateFilter(value)
              setPage(1)
            }}
            options={DATE_FILTERS}
          />
          <FilterSelect
            value={planFilter}
            onChange={(value) => {
              setPlanFilter(value)
              setPage(1)
            }}
            options={planFilters}
          />
          <FilterSelect
            value={statusFilter}
            onChange={(value) => {
              setStatusFilter(value)
              setPage(1)
            }}
            options={STATUS_FILTERS}
          />
        </div>
      </div>

      <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="overflow-x-auto px-[18px] pt-[18px] pb-[10px]">
          <div className="mb-[10px] hidden min-w-[980px] grid-cols-[0.95fr_1.5fr_1.1fr_0.9fr_0.85fr_1.1fr_0.9fr_0.85fr] gap-3 px-[16px] md:grid">
            {['ID', 'Hostels', 'Admin', 'City', 'Plan', 'Date', 'Status', 'Action'].map(
              (label) => (
                <span
                  key={label}
                  className={`text-[12px] font-medium text-[#98A2B3] ${
                    label === 'Action' ? 'text-right' : ''
                  }`}
                >
                  {label}
                </span>
              ),
            )}
          </div>

          <div className="flex min-w-[980px] flex-col gap-[10px]">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[0.95fr_1.5fr_1.1fr_0.9fr_0.85fr_1.1fr_0.9fr_0.85fr] items-center gap-3 rounded-[14px] border border-[#E8EAF0] bg-transparent px-[16px] py-[14px]"
              >
                <span className="font-sans text-[13px] font-medium text-[#121212]">
                  {row.id}
                </span>
                <span className="truncate text-[13px] font-medium text-[#121212]">
                  {row.hostel}
                </span>
                <span className="truncate text-[13px] text-[#667085]">{row.admin}</span>
                <span className="text-[13px] text-[#667085]">{row.city}</span>
                <span className="text-[13px] text-[#667085]">{row.plan}</span>
                <span className="font-sans text-[13px] text-[#667085]">{row.date}</span>
                <div>
                  <StatusBadge status={row.status} />
                </div>
                <div className="flex items-center justify-end gap-[8px]">
                  <Link
                    to={APP_ROUTES.hostelDetails(row.id)}
                    title="View"
                    aria-label={`View ${row.id}`}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                  >
                    <Eye size={15} strokeWidth={1.8} />
                  </Link>
                  <button
                    type="button"
                    title="Delete"
                    aria-label={`Delete ${row.id}`}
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
                No hostels found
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
                <span key={`ellipsis-${index}`} className="px-[4px] text-[13px] text-[#667085]">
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
