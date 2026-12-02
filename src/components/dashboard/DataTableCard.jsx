import { useNavigate } from 'react-router-dom'

function StatusBadge({ status }) {
  const styles = {
    Paid: 'bg-[#E8F8EF] text-[#16A34A]',
    Approved: 'bg-[#E8F8EF] text-[#16A34A]',
    Active: 'bg-[#E8F8EF] text-[#16A34A]',
    Pending: 'bg-[#FFF4E5] text-[#F59E0B]',
    Rejected: 'bg-[#FDECEC] text-[#F04438]',
    Failed: 'bg-[#FDECEC] text-[#F04438]',
    Inactive: 'bg-[#F2F4F7] text-[#667085]',
  }

  const className = styles[status]

  if (!className) {
    return <span className="text-[12px] font-medium text-[#6B7280]">{status}</span>
  }

  return (
    <span className={`inline-flex rounded-full px-[10px] py-[4px] text-[11px] font-semibold ${className}`}>
      {status}
    </span>
  )
}

export default function DataTableCard({ title, columns, rows, filterFn }) {
  const navigate = useNavigate()
  const visibleRows = filterFn ? rows.filter(filterFn) : rows

  return (
    <section className="rounded-[20px] bg-white px-[18px] pt-[18px] pb-[16px] font-syne shadow-[0_6px_20px_rgba(17,24,39,0.045)]">
      <h3 className="mb-[14px] text-[14px] font-semibold text-[#111827]">{title}</h3>

      <div className="mb-[10px] grid grid-cols-3 gap-2 px-[14px]">
        {columns.map((column) => (
          <span
            key={column.key}
            className={`text-[11px] font-medium text-[#9AA1B2] ${
              column.key === 'status' ? 'text-right' : ''
            }`}
          >
            {column.label}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-[10px]">
        {visibleRows.map((row, index) => {
          const clickable = Boolean(row.href)
          const RowTag = clickable ? 'button' : 'div'
          return (
            <RowTag
              key={`${row.id || row.hostel}-${row.status}-${index}`}
              type={clickable ? 'button' : undefined}
              onClick={clickable ? () => navigate(row.href) : undefined}
              className={`grid grid-cols-3 items-center gap-2 rounded-[12px] border border-[#E8EAF0] bg-transparent px-[14px] py-[12px] text-left transition-colors ${
                clickable ? 'cursor-pointer hover:border-[#00265C]/35 hover:bg-[#F8FAFC]' : ''
              }`}
            >
              {columns.map((column) => (
                <div
                  key={column.key}
                  className={`min-w-0 text-[12px] ${
                    column.key === 'status' ? 'flex justify-end' : 'text-[#374151]'
                  }`}
                >
                  {column.key === 'status' ? (
                    <StatusBadge status={row.status} />
                  ) : (
                    <span
                      className={`block truncate ${
                        column.key === 'hostel'
                          ? 'font-medium text-[#111827]'
                          : 'text-[#4B5563]'
                      }`}
                    >
                      {row[column.key]}
                    </span>
                  )}
                </div>
              ))}
            </RowTag>
          )
        })}

        {visibleRows.length === 0 && (
          <div className="rounded-[12px] border border-dashed border-[#E8EAF0] px-[14px] py-[18px] text-center text-[12px] text-[#9AA1B2]">
            No results found
          </div>
        )}
      </div>
    </section>
  )
}
