function StatusBadge({ status }) {
  const isPaid = status === 'Paid'
  const isPending = status === 'Pending'

  if (isPaid) {
    return (
      <span className="inline-flex rounded-full bg-[#E8F8EF] px-[10px] py-[4px] text-[11px] font-semibold text-[#16A34A]">
        {status}
      </span>
    )
  }

  if (isPending) {
    return (
      <span className="inline-flex rounded-full bg-[#FFF4E5] px-[10px] py-[4px] text-[11px] font-semibold text-[#F59E0B]">
        {status}
      </span>
    )
  }

  return (
    <span className="text-[12px] font-medium text-[#6B7280]">{status}</span>
  )
}

export default function DataTableCard({ title, columns, rows, filterFn }) {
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
        {visibleRows.map((row, index) => (
          <div
            key={`${row.hostel}-${index}`}
            className="grid grid-cols-3 items-center gap-2 rounded-[12px] border border-[#E8EAF0] bg-transparent px-[14px] py-[12px]"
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
          </div>
        ))}

        {visibleRows.length === 0 && (
          <div className="rounded-[12px] border border-dashed border-[#E8EAF0] px-[14px] py-[18px] text-center text-[12px] text-[#9AA1B2]">
            No results found
          </div>
        )}
      </div>
    </section>
  )
}
