import { useMemo, useState } from 'react'
import { paymentBars } from '../../data/dashboardData'
import RangeSelect from './RangeSelect'

const Y_LABELS = ['7k', '6k', '5k', '4k', '3k', '2k', '1k']

export default function PaymentChart() {
  const [range, setRange] = useState('6 months')
  const max = 7
  const bars = useMemo(() => paymentBars, [])

  return (
    <section className="flex min-h-[300px] flex-col rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="mb-[12px] flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#121212]">Payment Received</h3>
        <RangeSelect value={range} onChange={setRange} />
      </div>

      <div className="flex min-h-[220px] flex-1 gap-[10px]">
        <div className="flex w-[28px] flex-col justify-between pb-[28px] font-sans text-[10px] leading-none text-[#98A2B3]">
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

          <div className="absolute inset-x-0 top-0 bottom-[28px] flex items-end justify-between px-[10px]">
            {bars.map((bar) => (
              <div
                key={bar.month}
                className="flex h-full w-[26px] items-end justify-center"
              >
                <div
                  className={`w-full rounded-t-[10px] ${
                    bar.active ? 'bg-[#00265C]' : 'bg-[#E8EBF1]'
                  }`}
                  style={{ height: `${(bar.value / max) * 100}%` }}
                  title={`${bar.month}: ${bar.value}k`}
                />
              </div>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 flex justify-between px-[10px] text-center font-sans text-[11px] text-[#98A2B3]">
            {bars.map((bar) => (
              <span key={bar.month} className="w-[26px]">
                {bar.month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
