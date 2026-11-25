import { subscriptionSegments } from '../../data/dashboardData'

export default function SubscriptionChart() {
  const radius = 88
  const stroke = 28
  const cx = 120
  const cy = 118
  const circumference = Math.PI * radius

  let offset = 0
  const arcs = subscriptionSegments.map((segment) => {
    const length = (segment.value / 100) * circumference
    const item = {
      ...segment,
      dasharray: `${length} ${circumference}`,
      dashoffset: -offset,
    }
    offset += length
    return item
  })

  return (
    <section className="flex min-h-[360px] flex-col rounded-[24px] bg-white px-[22px] pt-[20px] pb-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <h3 className="mb-[8px] text-[15px] font-semibold text-[#121212]">
        Subscription Distribution
      </h3>

      <div className="relative mx-auto mt-[18px] h-[180px] w-[240px]">
        <svg viewBox="0 0 240 140" className="h-full w-full overflow-visible">
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#EEF1F6"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            transform={`rotate(180 ${cx} ${cy})`}
          />
          {arcs.map((arc) => (
            <circle
              key={arc.label}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={arc.color}
              strokeWidth={stroke}
              strokeDasharray={arc.dasharray}
              strokeDashoffset={arc.dashoffset}
              strokeLinecap="butt"
              transform={`rotate(180 ${cx} ${cy})`}
            />
          ))}
        </svg>

        <div className="absolute top-[78px] left-1/2 w-full -translate-x-1/2 text-center">
          <p className="font-sans text-[34px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
            11%
          </p>
          <p className="mt-[6px] text-[13px] font-medium text-[#667085]">Premium</p>
        </div>
      </div>

      <div className="mt-auto flex items-end justify-center gap-[28px] pt-[8px]">
        {subscriptionSegments.map((segment) => (
          <div key={segment.label} className="flex flex-col items-center">
            <span
              className="mb-[8px] h-[8px] w-[8px] rounded-full"
              style={{ backgroundColor: segment.color }}
            />
            <p className="font-sans text-[18px] leading-none font-bold text-[#121212]">
              {segment.value}%
            </p>
            <p className="mt-[6px] text-[12px] text-[#98A2B3]">{segment.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
