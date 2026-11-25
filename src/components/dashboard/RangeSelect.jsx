import { ChevronDown } from 'lucide-react'

export default function RangeSelect({ value, onChange, options = ['6 months', '3 months', '12 months'] }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="h-[30px] appearance-none rounded-full border border-[#E8EAF0] bg-white py-0 pr-[28px] pl-[12px] font-syne text-[12px] font-medium text-[#667085] outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="pointer-events-none absolute top-1/2 right-[8px] -translate-y-1/2 text-[#9AA1B2]"
      />
    </div>
  )
}
