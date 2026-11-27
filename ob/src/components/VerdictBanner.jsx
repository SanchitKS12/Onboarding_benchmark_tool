export default function VerdictBanner({ verdict, nameA, nameB }) {
  const title = verdict.winner === null ? 'It is a tie' : `${verdict.winner === 'a' ? nameA : nameB} onboards better`
  return (
    <div className="verdict">
      <h2>{title}</h2>
      <p>{verdict.headline}.</p>
    </div>
  )
}
