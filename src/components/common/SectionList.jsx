import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Eye, Trash2 } from 'lucide-react'
import FilterSelect from '../approvals/FilterSelect'
import StatusBadge from './StatusBadge'

const PAGE_SIZE = 7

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

export default function SectionList({
  title,
  rows,
  columns,
  filters = [],
  search = '',
  searchKeys = [],
  onView,
  getViewHref,
  onDelete,
  emptyText = 'No records found',
}) {
  const [page, setPage] = useState(1)
  const [filterValues, setFilterValues] = useState(() =>
    Object.fromEntries(filters.map((filter) => [filter.key, filter.options[0]])),
  )

  const query = search.trim().toLowerCase()

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch =
        !query ||
        searchKeys.some((key) => String(row[key] || '').toLowerCase().includes(query))

      const matchesFilters = filters.every((filter) => {
        const selected = filterValues[filter.key]
        if (!selected || selected === filter.options[0]) return true
        return row[filter.key] === selected
      })

      return matchesSearch && matchesFilters
    })
  }, [rows, query, searchKeys, filters, filterValues])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))

  useEffect(() => {
    setPage(1)
  }, [query, filterValues])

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
        <h2 className="font-bricolage text-[32px] font-medium text-[#121212]">{title}</h2>
        {filters.length > 0 && (
          <div className="flex flex-wrap items-center gap-[10px]">
            {filters.map((filter) => (
              <FilterSelect
                key={filter.key}
                value={filterValues[filter.key]}
                onChange={(value) => {
                  setFilterValues((prev) => ({ ...prev, [filter.key]: value }))
                  setPage(1)
                }}
                options={filter.options}
              />
            ))}
          </div>
        )}
      </div>

      <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="overflow-x-auto px-[18px] pt-[18px] pb-[10px]">
          <div
            className="mb-[10px] hidden min-w-[900px] gap-3 px-[16px] md:grid"
            style={{
              gridTemplateColumns: `${columns.map((col) => col.width || '1fr').join(' ')} 0.85fr`,
            }}
          >
            {columns.map((column) => (
              <span key={column.key} className="text-[12px] font-medium text-[#98A2B3]">
                {column.label}
              </span>
            ))}
            <span className="text-right text-[12px] font-medium text-[#98A2B3]">Action</span>
          </div>

          <div className="flex min-w-[900px] flex-col gap-[10px]">
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid items-center gap-3 rounded-[14px] border border-[#E8EAF0] px-[16px] py-[14px]"
                style={{
                  gridTemplateColumns: `${columns.map((col) => col.width || '1fr').join(' ')} 0.85fr`,
                }}
              >
                {columns.map((column) => (
                  <div key={column.key} className="min-w-0">
                    {column.type === 'status' ? (
                      <StatusBadge status={row[column.key]} />
                    ) : (
                      <span
                        className={`block truncate text-[13px] ${
                          column.strong ? 'font-medium text-[#121212]' : 'text-[#667085]'
                        }`}
                      >
                        {row[column.key]}
                      </span>
                    )}
                  </div>
                ))}
                <div className="flex items-center justify-end gap-[8px]">
                  {getViewHref ? (
                    <Link
                      to={getViewHref(row)}
                      title="View"
                      aria-label={`View ${row.id}`}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                    >
                      <Eye size={15} strokeWidth={1.8} />
                    </Link>
                  ) : onView ? (
                    <button
                      type="button"
                      title="View"
                      onClick={() => onView(row)}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                    >
                      <Eye size={15} strokeWidth={1.8} />
                    </button>
                  ) : null}
                  {onDelete && (
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => onDelete(row)}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                    >
                      <Trash2 size={15} strokeWidth={1.8} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {visibleRows.length === 0 && (
              <div className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[16px] py-[28px] text-center text-[13px] text-[#98A2B3]">
                {emptyText}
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
