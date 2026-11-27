export default function ScoreCard({ side, name, overall, scores, dimensions }) {
  return (
    <section className={`panel ${side}`}>
      <h3>{name}</h3>
      <p className="big">{overall}<small>/100</small></p>
      <dl className="dims">
        {dimensions.map((d) => (
          <div key={d.id}>
            <dt>{d.label}</dt>
            <dd><span className="bar"><i style={{ width: `${scores[d.id] ?? 0}%` }} /></span>{scores[d.id] ?? 0}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
