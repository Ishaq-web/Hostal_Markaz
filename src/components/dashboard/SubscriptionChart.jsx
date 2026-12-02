import { useState } from 'react'
import ellipse4 from '../../assets/Ellipse 4.png'
import ellipse5 from '../../assets/Ellipse 5.png'
import ellipse6 from '../../assets/Ellipse 6.png'

const FALLBACK_SEGMENTS = [
  { label: 'Basic', value: 0, color: '#00265C' },
  { label: 'Standard', value: 0, color: '#6B84B8' },
  { label: 'Premium', value: 0, color: '#C8D0E0' },
]

// Same-height stack so all three arcs share one circle (design-style)
const ELLIPSE_LAYERS = [
  { src: ellipse4, label: 'Basic', z: 1 },
  { src: ellipse5, label: 'Standard', z: 2 },
  { src: ellipse6, label: 'Premium', z: 3 },
]

export default function SubscriptionChart({ segments = FALLBACK_SEGMENTS }) {
  const list = segments.length ? segments : FALLBACK_SEGMENTS
  const [activeLabel, setActiveLabel] = useState(null)
  const highlight =
    list.find((segment) => segment.label === activeLabel) ||
    list.find((segment) => segment.label === 'Premium') ||
    list.reduce((best, segment) => (segment.value > (best?.value || -1) ? segment : best), null) ||
    list[0]

  return (
    <section className="flex min-h-[300px] flex-col overflow-hidden rounded-[24px] bg-white px-[22px] pt-[18px] pb-[14px] font-syne shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      <h3 className="text-[15px] font-semibold text-[#121212]">
        Subscription Distribution
      </h3>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden py-[8px]">
        <div
          className="relative mx-auto w-full max-w-[280px] overflow-hidden"
          style={{ aspectRatio: '1132 / 572' }}
        >
          {ELLIPSE_LAYERS.map((layer) => (
            <img
              key={layer.label}
              src={layer.src}
              alt=""
              aria-hidden="true"
              style={{ zIndex: layer.z }}
              className={`pointer-events-none absolute top-0 left-0 h-full w-auto max-w-none transition-opacity duration-200 ${
                activeLabel && activeLabel !== layer.label ? 'opacity-50' : 'opacity-100'
              }`}
            />
          ))}

          <div className="pointer-events-none absolute inset-0 z-[4] flex flex-col items-center justify-center pt-[10%] text-center">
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
