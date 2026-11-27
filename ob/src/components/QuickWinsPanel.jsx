export default function QuickWinsPanel({ app, wins }) {
  return (
    <section className="panel wins">
      <h3>Quick wins for {app}</h3>
      <ul>
        {wins.map((w) => (
          <li key={w.dimension}><strong>{w.dimension} ({w.score}/100).</strong> {w.tip}</li>
        ))}
      </ul>
    </section>
  )
}
