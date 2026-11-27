const choice = (opts, value, onChange) => (
  <div className="seg">
    {opts.map(([v, text]) => (
      <button type="button" key={v} className={value === v ? 'sel' : ''} aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>
    ))}
  </div>
)

export default function QuestionField({ question: q, value, onChange }) {
  const id = `q-${q.id}-${Math.random().toString(36).slice(2, 6)}`
  return (
    <div className="field" role="group" aria-labelledby={id}>
      <label id={id}>{q.label}</label>
      {q.type === 'rating' && choice([1, 2, 3, 4, 5].map((n) => [n, String(n)]), value, onChange)}
      {q.type === 'yesno' && choice([['yes', 'Yes'], ['no', 'No']], value, onChange)}
      {q.type === 'number' && (
        <input type="number" min="0" max="10" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />
      )}
    </div>
  )
}
