export default function Select({ label, value, onChange, options }) {
  return <label>{label}
    <select value={value} onChange={event => onChange(event.target.value)}>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  </label>;
}
