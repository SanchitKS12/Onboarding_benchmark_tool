import { useEffect, useState } from 'react'
import { listAudits } from '../services/dataService'

export default function History() {
  const [rows, setRows] = useState(null)
  useEffect(() => { listAudits().then(setRows).catch(() => setRows([])) }, [])
  if (rows === null) return <p>Loading past audits.</p>
  if (!rows.length) return <p>No audits yet. Run a benchmark and it will appear here.</p>
  return (
    <>
      <h2>Past audits</h2>
      <ul className="history">
        {rows.map((r) => (
          <li key={r.id} className="panel">
            <strong>{r.appA} vs {r.appB}</strong>
            <span>{r.verdict?.headline}</span>
            <time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleString()}</time>
          </li>
        ))}
      </ul>
    </>
  )
}
