import CustomSelect from '../common/CustomSelect'

export default function FilterSelect({ value, onChange, options }) {
  return (
    <CustomSelect
      value={value}
      onChange={onChange}
      options={options}
      size="md"
      placeholder={options?.[0] || 'Select'}
      searchable={Array.isArray(options) && options.length > 8}
    />
  )
}
