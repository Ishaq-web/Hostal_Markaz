import { useMemo, useState } from 'react'

const FALLBACK_SEGMENTS = [
  { label: 'Basic', value: 0, color: '#00265C' },
  { label: 'Standard', value: 0, color: '#6B84B8' },
  { label: 'Premium', value: 0, color: '#C8D0E0' },
]

function buildArcs(segments) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0)
  if (!total) return []

  const radius = 78
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return segments.map((segment) => {
    const length = (segment.value / total) * circumference
    const item = {
      ...segment,
      radius,
      circumference,
      dasharray: `${length} ${circumference - length}`,
      dashoffset: -offset,
    }
    offset += length
    return item
  })
}

export default function SubscriptionChart({ segments = FALLBACK_SEGMENTS }) {
  const list = segments.length ? segments : FALLBACK_SEGMENTS
  const [activeLabel, setActiveLabel] = useState(null)
  const arcs = useMemo(() => buildArcs(list), [list])
  const highlight =
    list.find((segment) => segment.label === activeLabel) ||
    list.find((segment) => segment.label === 'Premium') ||
    list.reduce((best, segment) => (segment.value > (best?.value || -1) ? segment : best), null) ||
    list[0]

  const hasData = list.some((segment) => segment.value > 0)

  return (
    <section className="flex min-h-[300px] flex-col rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <h3 className="text-[15px] font-semibold text-[#121212]">
        Subscription Distribution
      </h3>

      <div className="flex flex-1 flex-col items-center justify-center py-[8px]">
        <div className="relative mx-auto h-[180px] w-[180px]">
          {hasData ? (
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
              <circle cx="100" cy="100" r="78" fill="none" stroke="#EEF0F4" strokeWidth="28" />
              {arcs.map((arc) => (
                <circle
                  key={arc.label}
                  cx="100"
                  cy="100"
                  r={arc.radius}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth={activeLabel === arc.label ? 32 : 28}
                  strokeDasharray={arc.dasharray}
                  strokeDashoffset={arc.dashoffset}
                  strokeLinecap="butt"
                  className="cursor-pointer transition-[stroke-width] duration-200"
                  onMouseEnter={() => setActiveLabel(arc.label)}
                  onMouseLeave={() => setActiveLabel(null)}
                >
                  <title>
                    {arc.label}: {arc.value}%
                  </title>
                </circle>
              ))}
            </svg>
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full border-[28px] border-[#EEF0F4]">
              <p className="text-[12px] text-[#98A2B3]">No data</p>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="font-sans text-[34px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
              {highlight?.value ?? 0}%
            </p>
            <p className="mt-[4px] text-[13px] font-medium text-[#667085]">
              {highlight?.label || 'Premium'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 items-start gap-2">
        {list.map((segment) => (
          <button
            key={segment.label}
            type="button"
            onMouseEnter={() => setActiveLabel(segment.label)}
            onMouseLeave={() => setActiveLabel(null)}
            onClick={() => setActiveLabel(segment.label)}
            className="flex flex-col items-center text-center"
            title={`${segment.label}: ${segment.value}%`}
          >
            <p className="font-sans text-[18px] leading-none font-bold text-[#121212]">
              {segment.value}%
            </p>
            <div className="mt-[8px] flex items-center gap-[6px]">
              <span
                className="h-[8px] w-[8px] shrink-0 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <p className="text-[12px] leading-none text-[#98A2B3]">{segment.label}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
