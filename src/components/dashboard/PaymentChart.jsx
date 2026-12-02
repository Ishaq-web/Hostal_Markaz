import { useMemo, useState } from 'react'
import { buildPaymentBars } from '../../data/dashboardData'
import RangeSelect from './RangeSelect'

export default function PaymentChart({ payments = [], initialBars = [] }) {
  const [range, setRange] = useState('Monthly')

  const bars = useMemo(() => {
    if (payments.length) return buildPaymentBars(payments, range)
    return initialBars
  }, [payments, range, initialBars])

  const maxValue = Math.max(...bars.map((bar) => bar.value), 1)
  const axisMax = Math.max(7, Math.ceil(maxValue))
  const yLabels = Array.from({ length: 7 }, (_, index) => `${axisMax - index}k`)

  return (
    <section className="flex min-h-[300px] flex-col rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <div className="mb-[12px] flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#121212]">Payment Received</h3>
        <RangeSelect value={range} onChange={setRange} />
      </div>

      <div className="flex min-h-[220px] flex-1 gap-[10px]">
        <div className="flex w-[28px] flex-col justify-between pb-[28px] font-sans text-[10px] leading-none text-[#98A2B3]">
          {yLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="relative flex-1">
          <div className="absolute inset-x-0 top-0 bottom-[28px] flex flex-col justify-between">
            {yLabels.map((label) => (
              <div key={label} className="border-t border-dashed border-[#E6EAF0]" />
            ))}
          </div>

          {bars.every((bar) => bar.value === 0) ? (
            <div className="absolute inset-x-0 top-0 bottom-[28px] flex items-center justify-center text-[12px] text-[#98A2B3]">
              No payment data for this range
            </div>
          ) : (
            <div className="absolute inset-x-0 top-0 bottom-[28px] flex items-end justify-between px-[10px]">
              {bars.map((bar) => (
                <div
                  key={`${bar.month}-${range}`}
                  className="flex h-full w-[26px] items-end justify-center"
                >
                  <div
                    className={`w-full rounded-t-[10px] ${
                      bar.active ? 'bg-[#00265C]' : 'bg-[#E8EBF1]'
                    }`}
                    style={{ height: `${Math.max(4, (bar.value / axisMax) * 100)}%` }}
                    title={`${bar.month}: ${bar.value}k`}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex justify-between px-[10px] text-center font-sans text-[11px] text-[#98A2B3]">
            {bars.map((bar) => (
              <span key={`${bar.month}-label`} className="w-[26px]">
                {bar.month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
