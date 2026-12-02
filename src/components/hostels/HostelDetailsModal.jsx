import StatusBadge from '../common/StatusBadge'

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

export default function HostelDetailsModal({
  open,
  hostel,
  subscription = null,
  onClose,
  onEdit,
  onManageSubscription,
}) {
  if (!open || !hostel) return null

  const packageName = subscription?.plan || hostel.plan
  const startDate = subscription?.startDate || hostel.subscriptionStart
  const endDate = subscription?.endDate || hostel.subscriptionEnd
  const subStatus =
    subscription?.status || hostel.subscriptionStatus || (packageName ? '—' : 'None')
  const duration = subscription?.duration || '—'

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
          {hostel.logo ? (
            <div className="mb-[18px] flex items-center gap-[14px] border-b border-[#EEF0F4] pb-[18px]">
              <img
                src={hostel.logo}
                alt={`${hostel.hostel} logo`}
                className="h-[64px] w-[64px] rounded-[16px] border border-[#E6EAF0] object-cover"
              />
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#98A2B3]">Hostel Photo / Logo</p>
                <p className="mt-[6px] truncate text-[14px] font-semibold text-[#121212]">
                  {hostel.hostel}
                </p>
              </div>
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Hostel Name" value={hostel.hostel} />
            <InfoField label="Admin Name" value={hostel.admin} />
            <InfoField label="City" value={hostel.city} />
            <InfoField label="Assigned Package" value={packageName} />
            <InfoField label="Email" value={hostel.email} />
            <InfoField label="Phone" value={hostel.phone} />
            <InfoField label="CNIC" value={hostel.cnic} />
            <InfoField label="Admin Password" value={hostel.password} />
            <InfoField label="Date" value={hostel.date} />
            <InfoField label="Activity" value={hostel.activity} />
            <div className="sm:col-span-2">
              <InfoField label="Address" value={hostel.address} />
            </div>
          </div>
        </div>

        <div className="mt-[16px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          <div className="mb-[14px] flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold text-[#121212]">Subscription</p>
            {subStatus && subStatus !== '—' && subStatus !== 'None' ? (
              <StatusBadge status={subStatus} />
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Package" value={packageName} />
            <InfoField label="Duration" value={duration} />
            <InfoField label="Start Date" value={startDate} />
            <InfoField label="Expiry Date" value={endDate} />
            <InfoField label="Subscription Status" value={subStatus} />
            <InfoField
              label="Payment Status"
              value={subscription?.paymentStatus || '—'}
            />
          </div>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onManageSubscription?.(hostel, subscription)}
            className="rounded-full border border-[#00265C] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#00265C] transition-colors hover:bg-[#F5F8FC]"
          >
            Manage Subscription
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
