function Dropdown({ label, options, value, onChange }) {
  return (
    <label className="mr-2">
      {label}
      <select
        className="border p-1 ml-1"
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        <option value="">All</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </label>
  );
}

export default Dropdown;