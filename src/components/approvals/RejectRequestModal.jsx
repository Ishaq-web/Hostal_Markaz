import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const REJECTION_REASONS = [
  'Incomplete payment information',
  'Invalid payment proof',
  'Incorrect hostel details',
  'Duplicate request',
  'Other',
]

function RejectIcon() {
  return (
    <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FDECEC]">
      <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#F04438]">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3.5 3.5l9 9M12.5 3.5l-9 9"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}

export default function RejectRequestModal({ open, onCancel, onConfirm }) {
  const [reason, setReason] = useState(REJECTION_REASONS[0])
  const [note, setNote] = useState('')

  useEffect(() => {
    if (open) {
      setReason(REJECTION_REASONS[0])
      setNote('')
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reject-request-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[460px] rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <RejectIcon />

        <h2
          id="reject-request-title"
          className="mt-[18px] text-center text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
        >
          Reject Subscription Request?
        </h2>

        <p className="mt-[10px] text-center text-[13px] leading-[1.5] text-[#667085]">
          Please provide a reason for rejecting this request.
        </p>

        <div className="mt-[20px]">
          <label
            htmlFor="rejection-reason"
            className="mb-[8px] block text-[13px] font-semibold text-[#121212]"
          >
            Rejection Reason
          </label>
          <div className="relative">
            <select
              id="rejection-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="h-[46px] w-full appearance-none rounded-full border border-[#D0D5DD] bg-white px-[18px] pr-[42px] text-[13px] font-medium text-[#121212] outline-none transition-colors focus:border-[#00265C]"
            >
              {REJECTION_REASONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute top-1/2 right-[16px] -translate-y-1/2 text-[#667085]"
            />
          </div>
        </div>

        <div className="mt-[16px]">
          <label
            htmlFor="rejection-note"
            className="mb-[8px] block text-[13px] font-semibold text-[#121212]"
          >
            Additional Note
          </label>
          <textarea
            id="rejection-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Explain the issue to the hostel admin..."
            rows={4}
            className="w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-white px-[16px] py-[14px] text-[13px] leading-[1.5] text-[#121212] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#00265C]"
          />
        </div>

        <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm({ reason, note })}
            className="rounded-full bg-[#F04438] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(240,68,56,0.22)] transition-colors hover:bg-[#D92D20]"
          >
            Confirm Rejection
          </button>
        </div>
      </div>
    </div>
  )
}
