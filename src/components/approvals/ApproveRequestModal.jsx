function ApproveSealIcon() {
  return (
    <div className="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#E8F8EF]">
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21 2.5l2.4 2.1 3.1-.7 1.6 2.8 2.9.9.7 3.1 2.8 1.6-.7 3.1 2.1 2.4-2.1 2.4.7 3.1-2.8 1.6-.7 3.1-2.9.9-1.6 2.8-3.1-.7L21 39.5l-2.4-2.1-3.1.7-1.6-2.8-2.9-.9-.7-3.1-2.8-1.6.7-3.1L6.1 24.4 4 21l2.1-2.4-.7-3.1 2.8-1.6.7-3.1 2.9-.9 1.6-2.8 3.1.7L21 2.5z"
          fill="#22C55E"
        />
        <path
          d="M13.5 21.2l4.4 4.4 10.6-10.6"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function ApproveRequestModal({ open, request, onCancel, onConfirm }) {
  if (!open || !request) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 px-[16px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="approve-request-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[460px] rounded-[28px] bg-white px-[28px] pt-[28px] pb-[24px] font-syne shadow-[0_24px_60px_rgba(16,24,40,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        <ApproveSealIcon />

        <h2
          id="approve-request-title"
          className="mt-[18px] text-center text-[22px] leading-tight font-bold tracking-[-0.02em] text-[#121212]"
        >
          Approve Subscription Request?
        </h2>

        <p className="mt-[10px] text-center text-[13px] leading-[1.5] text-[#667085]">
          You are about to approve the {request.plan} subscription request for{' '}
          {request.hostel}.
        </p>

        <div className="mt-[18px] flex items-center justify-between gap-4 rounded-[16px] bg-[#F5F6F8] px-[18px] py-[16px]">
          <div className="min-w-0">
            <p className="text-[13px] text-[#98A2B3]">
              Plan:{' '}
              <span className="font-semibold text-[#121212]">{request.plan}</span>
            </p>
            <p className="mt-[6px] text-[13px] text-[#98A2B3]">
              Duration:{' '}
              <span className="font-semibold text-[#121212]">{request.duration}</span>
            </p>
          </div>
          <p className="shrink-0 text-[22px] leading-none font-bold tracking-[-0.02em] text-[#00265C]">
            {request.amount}
          </p>
        </div>

        <p className="mt-[14px] text-center text-[12px] leading-[1.5] text-[#98A2B3]">
          Approval should activate the subscription only when your payment and
          activation conditions have been met.
        </p>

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
            onClick={onConfirm}
            className="rounded-full bg-[#00265C] px-[16px] py-[12px] text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(0,38,92,0.22)] transition-colors hover:bg-[#001F4D]"
          >
            Confirm Approval
          </button>
        </div>
      </div>
    </div>
  )
}
