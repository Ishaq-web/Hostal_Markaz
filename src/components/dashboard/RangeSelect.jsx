import CustomSelect from '../common/CustomSelect'

export default function RangeSelect({
  value,
  onChange,
  options = ['6 months', '3 months', '12 months'],
}) {
  return (
    <CustomSelect
      value={value}
      onChange={onChange}
      options={options}
      size="sm"
      placeholder="Select range"
    />
  )
}
