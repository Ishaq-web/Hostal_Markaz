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

function InfoField({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

export default function HostelDetailsModal({ open, hostel, onClose, onEdit }) {
  if (!open || !hostel) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hostel-details-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2
              id="hostel-details-title"
              className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
            >
              Hostel Details
            </h2>
            <p className="mt-[8px] text-[13px] text-[#667085]">
              ID: <span className="font-semibold text-[#121212]">{hostel.id}</span>
            </p>
          </div>
          <StatusBadge status={hostel.status} />
        </div>

        <div className="mt-[20px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Hostel Name" value={hostel.hostel} />
            <InfoField label="Admin Name" value={hostel.admin} />
            <InfoField label="City" value={hostel.city} />
            <InfoField label="Plan" value={hostel.plan} />
            <InfoField label="Email" value={hostel.email} />
            <InfoField label="Phone" value={hostel.phone} />
            <InfoField label="Date" value={hostel.date} />
            <InfoField label="Activity" value={hostel.activity} />
            <div className="sm:col-span-2">
              <InfoField label="Address" value={hostel.address} />
            </div>
          </div>
        </div>

        <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onEdit?.(hostel)}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            Edit Hostel
          </button>
        </div>
      </div>
    </div>
  )
}
