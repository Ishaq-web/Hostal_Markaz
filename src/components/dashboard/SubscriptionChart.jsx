import { subscriptionSegments } from '../../data/dashboardData'
import ellipse4 from '../../assets/Ellipse 4.png'
import ellipse5 from '../../assets/Ellipse 5.png'
import ellipse6 from '../../assets/Ellipse 6.png'

/**
 * Ellipse assets share the same height (572) and different widths:
 * 4 = 1132 (longest / lightest), 5 = 1027, 6 = 819 (shortest / darkest).
 * Left-align + h-full/w-auto so each keeps its natural aspect ratio on one curve.
 */
const ELLIPSE_ASPECT = '1132 / 572'

export default function SubscriptionChart() {
  return (
    <section className="flex min-h-[300px] flex-col rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <h3 className="text-[15px] font-semibold text-[#121212]">
        Subscription Distribution
      </h3>

      <div className="flex flex-1 flex-col items-center justify-center py-[8px]">
        <div
          className="relative mx-auto w-full max-w-[260px]"
          style={{ aspectRatio: ELLIPSE_ASPECT }}
        >
          <img
            src={ellipse4}
            alt=""
            className="pointer-events-none absolute top-0 left-0 z-[1] h-full w-auto max-w-none select-none"
            draggable={false}
          />
          <img
            src={ellipse5}
            alt=""
            className="pointer-events-none absolute top-0 left-0 z-[2] h-full w-auto max-w-none select-none"
            draggable={false}
          />
          <img
            src={ellipse6}
            alt=""
            className="pointer-events-none absolute top-0 left-0 z-[3] h-full w-auto max-w-none select-none"
            draggable={false}
          />

          <div className="absolute top-[68%] left-1/2 z-[4] -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="font-sans text-[34px] leading-none font-bold tracking-[-0.03em] text-[#121212]">
              11%
            </p>
            <p className="mt-[4px] text-[13px] font-medium text-[#667085]">Premium</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 items-start gap-2">
        {subscriptionSegments.map((segment) => (
          <div key={segment.label} className="flex flex-col items-center text-center">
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
          </div>
        ))}
      </div>
    </section>
  )
}
