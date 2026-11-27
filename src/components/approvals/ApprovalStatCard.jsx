import totalRequestIcon from '../../assets/totalRequestIcon.png'
import pendingRequestIcon from '../../assets/pendingRequestIcon.png'
import approvedRequestIcon from '../../assets/approvedRequest.Icon.png'
import rejectRequestIcon from '../../assets/RejectRequestIcon.png'

const imageIconMap = {
  'total-requests': totalRequestIcon,
  'pending-requests': pendingRequestIcon,
  'approved-requests': approvedRequestIcon,
  'rejected-requests': rejectRequestIcon,
}

function TrendUpIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path
        d="M5 1.5L8.5 5.5H6.2V8.5H3.8V5.5H1.5L5 1.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function ApprovalStatCard({
  id,
  title,
  value,
  change,
  iconBg,
}) {
  const imageSrc = imageIconMap[id]

  return (
    <article className="relative flex min-h-[138px] flex-col overflow-hidden rounded-[24px] bg-white px-[20px] pt-[18px] pb-[16px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="flex items-start justify-between gap-3">
        <p className="pt-[2px] text-[13px] leading-[1.2] font-medium text-[#121212]">
          {title}
        </p>
        <span
          className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px]"
          style={{ backgroundColor: iconBg }}
        >
          {imageSrc && (
            <img
              src={imageSrc}
              alt=""
              className="h-[16px] w-[16px] object-contain brightness-0 invert"
            />
          )}
        </span>
      </div>

      <div className="mt-[14px] flex items-start gap-[10px]">
        <p className="font-sans text-[30px] leading-none font-bold tracking-[-0.04em] text-[#121212]">
          {value}
        </p>

        <div className="flex flex-col items-start gap-[5px]">
          <span className="inline-flex items-center gap-[4px] rounded-full bg-[#EAF8F0] px-[8px] py-[3px] text-[11px] font-semibold text-[#12B76A]">
            <TrendUpIcon />
            {change}
          </span>
          <p className="text-[11px] leading-none text-[#98A2B3]">vs, last month</p>
        </div>
      </div>
    </article>
  )
}
