export default function AppAutocomplete({ id, label, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={`app-${id}`}>{label}</label>
      <input id={`app-${id}`} type="text" list={`list-${id}`} value={value} placeholder="Type or pick an app"
        onChange={(e) => onChange(e.target.value)} />
      <datalist id={`list-${id}`}>{options.map((o) => <option key={o} value={o} />)}</datalist>
    </div>
  )
}
