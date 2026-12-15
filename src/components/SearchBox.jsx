export default function SearchBox({ value, onChange }) {
  return <label>Search farms
    <input type="search" value={value} placeholder="Location, description or type"
      onChange={event => onChange(event.target.value)} />
  </label>;
}
