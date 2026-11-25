import { useMemo, useState } from 'react'
import { growthPoints } from '../../data/dashboardData'
import RangeSelect from './RangeSelect'

const Y_LABELS = ['70', '60', '50', '40', '30', '20', '10']

export default function HostelGrowthChart() {
  const [range, setRange] = useState('6 months')

  const path = useMemo(() => {
    const width = 320
    const height = 230
    const min = 10
    const max = 70
    const stepX = width / (growthPoints.length - 1)

    const points = growthPoints.map((point, index) => {
      const x = index * stepX
      const y = height - ((point.value - min) / (max - min)) * height
      return { x, y }
    })

    let d = `M ${points[0].x} ${points[0].y}`
    for (let i = 1; i < points.length; i += 1) {
      const prev = points[i - 1]
      const curr = points[i]
      const cpx1 = prev.x + (curr.x - prev.x) * 0.4
      const cpx2 = prev.x + (curr.x - prev.x) * 0.6
      d += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`
    }

    return { d, width, height, points }
  }, [])

  return (
    <section className="flex min-h-[360px] flex-col rounded-[24px] bg-white px-[22px] pt-[20px] pb-[18px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="mb-[18px] flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#121212]">Hostel Growth</h3>
        <RangeSelect value={range} onChange={setRange} />
      </div>

      <div className="flex min-h-[280px] flex-1 gap-[10px]">
        <div className="flex w-[24px] flex-col justify-between pb-[28px] font-sans text-[10px] leading-none text-[#98A2B3]">
          {Y_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-0 bottom-[28px] flex flex-col justify-between">
            {Y_LABELS.map((label) => (
              <div
                key={label}
                className="border-t border-dashed border-[#E6EAF0]"
              />
            ))}
          </div>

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
          </svg>

          <div className="absolute inset-x-0 bottom-0 flex justify-between font-sans text-[11px] text-[#98A2B3]">
            {growthPoints.map((point) => (
              <span key={point.month}>{point.month}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
