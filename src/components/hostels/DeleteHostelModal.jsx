export default function DeleteHostelModal({ open, hostel, submitting = false, onCancel, onConfirm }) {
  if (!open || !hostel) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-hostel-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[460px] rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FDECEC]">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#F04438]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5l9 9M12.5 3.5l-9 9"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <h2
          id="delete-hostel-title"
          className="mt-[18px] text-center text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
        >
          Delete Hostel?
        </h2>
        <p className="mt-[10px] text-center text-[13px] leading-[1.5] text-[#667085]">
          You are about to delete <span className="font-semibold text-[#121212]">{hostel.hostel}</span>{' '}
          ({hostel.id}). This action cannot be undone.
        </p>

        <div className="mt-[22px] grid grid-cols-2 gap-[12px]">
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-full border border-[#121212] bg-white px-[16px] py-[12px] text-[13px] font-semibold text-[#121212] transition-colors hover:bg-[#F5F6F8] disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={submitting}
            className="rounded-full bg-[#F04438] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(240,68,56,0.22)] transition-colors hover:bg-[#D92D20] disabled:opacity-60"
          >
            {submitting ? 'Deleting...' : 'Confirm Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
