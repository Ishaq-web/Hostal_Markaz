import { ChevronDown } from 'lucide-react'

export default function FilterSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="h-[38px] min-w-[110px] appearance-none rounded-full border border-[#E6EAF0] bg-white py-0 pr-[34px] pl-[16px] font-syne text-[13px] font-medium text-[#667085] outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute top-1/2 right-[12px] -translate-y-1/2 text-[#98A2B3]"
      />
    </div>
  )
}
