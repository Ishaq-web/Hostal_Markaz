import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import PageBackHeader from './PageBackHeader'

export default function DetailsModal({
  open = true,
  asPage = false,
  title,
  subtitle,
  status,
  fields = [],
  primaryLabel,
  secondaryLabel = 'Close',
  backTo,
  onPrimary,
  onClose,
  extraActions = null,
  children = null,
}) {
  if (!asPage && !open) return null

  const body = (
    <>
      {asPage ? (
        <PageBackHeader title={title} backTo={backTo} onBack={onClose} />
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]">
              {title}
            </h2>
            {subtitle ? <p className="mt-[8px] text-[13px] text-[#667085]">{subtitle}</p> : null}
          </div>
          {status ? <StatusBadge status={status} /> : null}
        </div>
      )}

      {asPage ? (
        <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3">
          {subtitle ? <p className="text-[15px] text-[#667085]">{subtitle}</p> : <span />}
          {status ? <StatusBadge status={status} /> : null}
        </div>
      ) : null}

      <div className="mt-[20px] rounded-[20px] border border-[#EEF0F4] px-[18px] py-[18px]">
        <div className="grid grid-cols-1 gap-y-[18px] gap-x-[16px] sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className={field.full ? 'sm:col-span-2' : ''}>
              <p className="text-[12px] font-medium text-[#98A2B3]">{field.label}</p>
              <p className="mt-[8px] break-words text-[14px] font-semibold text-[#121212]">
                {field.value || '—'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {children}

      <div
        className={`mt-[22px] grid gap-[12px] ${
          primaryLabel || extraActions ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {asPage && backTo ? (
          <Link
            to={backTo}
            className="inline-flex items-center justify-center rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Back
          </Link>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            {asPage ? 'Back' : secondaryLabel}
          </button>
        )}
        {primaryLabel ? (
          <button
            type="button"
            onClick={onPrimary}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            {primaryLabel}
          </button>
        ) : null}
      </div>
      {extraActions}
    </>
  )

  if (asPage) {
    return (
      <div className="rounded-[24px] bg-white px-[24px] pt-[22px] pb-[24px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)] sm:px-[28px]">
        {body}
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px] py-[24px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-[28px] bg-white px-[28px] pt-[26px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        {body}
      </div>
    </div>
  )
}
