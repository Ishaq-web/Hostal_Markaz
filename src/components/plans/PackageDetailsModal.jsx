import StatusBadge from '../common/StatusBadge'
import {
  formatCurrency,
  formatDurationLabel,
  getSubscriptionsForPackage,
} from '../../data/plansData'
import { formatHostelDate } from '../../data/hostelsData'

function InfoField({ label, value, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : 'min-w-0'}>
      <p className="text-[12px] font-medium text-[#98A2B3]">{label}</p>
      <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
        {value || '—'}
      </p>
    </div>
  )
}

export default function PackageDetailsModal({
  open,
  pkg,
  subscriptions = [],
  onClose,
  onEdit,
  onAssign,
  onManageSubscription,
}) {
  if (!open || !pkg) return null

  const assigned = getSubscriptionsForPackage(pkg, subscriptions).filter((sub) =>
    ['Active', 'Pending', 'Expiring', 'Expired', 'Cancelled'].includes(sub.status),
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
              Package Details
            </h2>
            <p className="mt-[8px] text-[13px] text-[#667085]">
              ID: <span className="font-semibold text-[#121212]">{pkg.id}</span>
            </p>
          </div>
          <StatusBadge status={pkg.status} />
        </div>

        <div className="mt-[20px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
          <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
            <InfoField label="Package Name" value={pkg.name} />
            <InfoField label="Package Code" value={pkg.code} />
            <InfoField label="Package Type" value={pkg.type} />
            <InfoField label="Duration" value={formatDurationLabel(pkg)} />
            <InfoField label="Original Price" value={formatCurrency(pkg.price, pkg.currency)} />
            <InfoField
              label="Discount"
              value={pkg.discount ? `${pkg.discount}%` : 'None'}
            />
            <InfoField
              label="Final Price"
              value={formatCurrency(pkg.finalPrice, pkg.currency)}
            />
            <InfoField label="Created Date" value={formatHostelDate(pkg.createdAt)} />
            <InfoField
              label="Max Students"
              value={pkg.maxStudents === '' || pkg.maxStudents == null ? '—' : pkg.maxStudents}
            />
            <InfoField
              label="Max Rooms"
              value={pkg.maxRooms === '' || pkg.maxRooms == null ? '—' : pkg.maxRooms}
            />
            <InfoField label="Description" value={pkg.description} full />
          </div>
        </div>

        <div className="mt-[16px]">
          <p className="mb-[10px] text-[12px] font-medium text-[#98A2B3]">Package Features</p>
          <div className="flex flex-wrap gap-[8px]">
            {(pkg.features || []).length > 0 ? (
              pkg.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-[#EEF4FF] px-[12px] py-[6px] text-[12px] font-semibold text-[#3538CD]"
                >
                  {feature}
                </span>
              ))
            ) : (
              <span className="text-[13px] text-[#98A2B3]">No features listed</span>
            )}
          </div>
        </div>

        <div className="mt-[18px]">
          <p className="mb-[10px] text-[12px] font-medium text-[#98A2B3]">Assigned Hostels</p>
          <div className="overflow-hidden rounded-[16px] border border-[#EEF0F4]">
            {assigned.length === 0 ? (
              <p className="px-[16px] py-[18px] text-center text-[13px] text-[#98A2B3]">
                No hostels assigned to this package yet
              </p>
            ) : (
              <div className="divide-y divide-[#EEF0F4]">
                {assigned.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-[16px] py-[12px]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#121212]">
                        {sub.hostel}
                      </p>
                      <p className="mt-[2px] text-[12px] text-[#667085]">
                        {sub.hostelId || '—'} · {sub.startDate} → {sub.endDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={sub.status} />
                      <button
                        type="button"
                        onClick={() => onManageSubscription?.(sub)}
                        className="rounded-full border border-[#E6EAF0] px-[12px] py-[6px] text-[12px] font-semibold text-[#00265C] hover:border-[#00265C]"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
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
            onClick={() => onEdit?.(pkg)}
            className="rounded-full border border-[#00265C] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#00265C] transition-colors hover:bg-[#F5F8FC]"
          >
            Edit Package
          </button>
          <button
            type="button"
            onClick={() => onAssign?.(pkg)}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            Assign Package
          </button>
        </div>
      </div>
    </div>
  )
}
