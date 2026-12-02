import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import FilterSelect from './FilterSelect'
import ConfirmModal from '../common/ConfirmModal'
import { APP_ROUTES } from '../../constants/navigation'
import {
  DATE_FILTERS,
  PLAN_FILTERS,
  STATUS_FILTERS,
  PAGE_SIZE,
} from '../../data/approvalsData'
import { matchesDateFilter } from '../../data/hostelsData'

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

export default function SubscriptionRequestsTable({
  search = '',
  rows = [],
  onDelete,
}) {
  const [dateFilter, setDateFilter] = useState('Date')
  const [planFilter, setPlanFilter] = useState('Plan')
  const [statusFilter, setStatusFilter] = useState('Status')
  const [page, setPage] = useState(1)
  const [pendingDelete, setPendingDelete] = useState(null)

  const query = search.trim().toLowerCase()

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch =
        !query ||
        row.hostel.toLowerCase().includes(query) ||
        row.id.toLowerCase().includes(query) ||
        row.owner?.toLowerCase().includes(query) ||
        row.city?.toLowerCase().includes(query)
      const matchesPlan = planFilter === 'Plan' || row.plan === planFilter
      const matchesStatus = statusFilter === 'Status' || row.status === statusFilter
      const matchesDate = matchesDateFilter(row.date, dateFilter)
      return matchesSearch && matchesPlan && matchesStatus && matchesDate
    })
  }, [rows, query, planFilter, statusFilter, dateFilter])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleRows = filteredRows.slice(startIndex, startIndex + PAGE_SIZE)
  const showingFrom = filteredRows.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + PAGE_SIZE, filteredRows.length)

  const pageNumbers = Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
    if (totalPages <= 5) return i + 1
    const start = Math.min(Math.max(currentPage - 2, 1), totalPages - 4)
    return start + i
  })

  return (
    <div className="mt-[22px] font-syne">
      <div className="mb-[14px] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-bricolage text-[32px] font-medium text-[#121212]">
          Subscription Requests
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
            options={PLAN_FILTERS}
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
          <div className="mb-[10px] hidden min-w-[780px] grid-cols-[1.1fr_1.6fr_1fr_1.2fr_1fr_0.9fr] gap-3 px-[16px] md:grid">
            {['ID', 'Hostel', 'Plan', 'Date', 'Status', 'Action'].map((label) => (
              <span
                key={label}
                className={`text-[12px] font-medium text-[#98A2B3] ${
                  label === 'Action' ? 'text-right' : ''
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="flex min-w-[780px] flex-col gap-[10px]">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[1.1fr_1.6fr_1fr_1.2fr_1fr_0.9fr] items-center gap-3 rounded-[14px] border border-[#E8EAF0] bg-transparent px-[16px] py-[14px]"
              >
                <span className="font-sans text-[13px] font-medium text-[#121212]">
                  {row.id}
                </span>
                <span className="truncate text-[13px] font-medium text-[#121212]">
                  {row.hostel}
                </span>
                <span className="text-[13px] text-[#667085]">{row.plan}</span>
                <span className="font-sans text-[13px] text-[#667085]">{row.date}</span>
                <div>
                  <StatusBadge status={row.status} />
                </div>
                <div className="flex items-center justify-end gap-[8px]">
                  <Link
                    to={APP_ROUTES.approvalDetails(row.id)}
                    title="View"
                    aria-label={`View ${row.id}`}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                  >
                    <Eye size={15} strokeWidth={1.8} />
                  </Link>
                  <button
                    type="button"
                    title="Delete"
                    onClick={() => setPendingDelete(row)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                  >
                    <Trash2 size={15} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            ))}

            {visibleRows.length === 0 && (
              <div className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[16px] py-[28px] text-center text-[13px] text-[#98A2B3]">
                No subscription requests found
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

            {pageNumbers.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-[8px] font-sans text-[13px] font-semibold transition-colors ${
                  num === currentPage
                    ? 'bg-[#00265C] text-white'
                    : 'border border-[#E6EAF0] bg-white text-[#667085] hover:border-[#00265C]'
                }`}
              >
                {num}
              </button>
            ))}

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

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete Request?"
        description={`Delete subscription request ${pendingDelete?.id || ''} for ${pendingDelete?.hostel || 'this hostel'}?`}
        confirmLabel="Confirm Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return
          onDelete?.(pendingDelete.id)
          setPendingDelete(null)
        }}
      />
    </div>
  )
}
