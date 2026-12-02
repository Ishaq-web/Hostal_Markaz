import { useMemo, useState } from 'react'
import { buildGrowthPoints } from '../../data/dashboardData'
import RangeSelect from './RangeSelect'

export default function HostelGrowthChart({ hostels = [], initialPoints = [] }) {
  const [range, setRange] = useState('Monthly')

  const points = useMemo(() => {
    if (hostels.length) return buildGrowthPoints(hostels, range)
    return initialPoints
  }, [hostels, range, initialPoints])

  const path = useMemo(() => {
    const width = 320
    const height = 230
    if (!points.length) {
      return { d: '', width, height, points: [], labels: ['70', '60', '50', '40', '30', '20', '10'] }
    }

    const values = points.map((point) => point.value)
    const rawMax = Math.max(...values, 10)
    const rawMin = Math.min(...values, 0)
    const max = Math.max(10, Math.ceil(rawMax / 10) * 10)
    const min = Math.max(0, Math.floor(rawMin / 10) * 10)
    const stepX = points.length > 1 ? width / (points.length - 1) : width

    const mapped = points.map((point, index) => {
      const x = index * stepX
      const y =
        max === min
          ? height / 2
          : height - ((point.value - min) / (max - min)) * height
      return { x, y, ...point }
    })

    let d = `M ${mapped[0].x} ${mapped[0].y}`
    for (let i = 1; i < mapped.length; i += 1) {
      const prev = mapped[i - 1]
      const curr = mapped[i]
      const cpx1 = prev.x + (curr.x - prev.x) * 0.4
      const cpx2 = prev.x + (curr.x - prev.x) * 0.6
      d += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`
    }

    const labels = Array.from({ length: 7 }, (_, index) =>
      String(Math.round(max - ((max - min) / 6) * index)),
    )

    return { d, width, height, points: mapped, labels }
  }, [points])

  return (
    <section className="flex min-h-[300px] flex-col rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="mb-[12px] flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#121212]">Hostel Growth</h3>
        <RangeSelect value={range} onChange={setRange} />
      </div>

      <div className="flex min-h-[220px] flex-1 gap-[10px]">
        <div className="flex w-[24px] flex-col justify-between pb-[28px] font-sans text-[10px] leading-none text-[#98A2B3]">
          {path.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-0 bottom-[28px] flex flex-col justify-between">
            {path.labels.map((label) => (
              <div key={label} className="border-t border-dashed border-[#E6EAF0]" />
            ))}
          </div>

          {points.length === 0 ? (
            <div className="absolute inset-x-0 top-0 bottom-[28px] flex items-center justify-center text-[12px] text-[#98A2B3]">
              No hostel growth data
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${path.width} ${path.height}`}
              className="absolute inset-x-0 top-0 bottom-[28px] h-auto w-full"
              preserveAspectRatio="none"
            >
              <path
                d={path.d}
                fill="none"
                stroke="#00265C"
                strokeWidth="3.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {path.points.map((point) => (
                <circle
                  key={`${point.month}-${point.value}`}
                  cx={point.x}
                  cy={point.y}
                  r="3.5"
                  fill="#00265C"
                >
                  <title>
                    {point.month}: {point.value} hostels
                  </title>
                </circle>
              ))}
            </svg>
          )}

          <div className="absolute inset-x-0 bottom-0 flex justify-between font-sans text-[11px] text-[#98A2B3]">
            {points.map((point) => (
              <span key={point.month}>{point.month}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
