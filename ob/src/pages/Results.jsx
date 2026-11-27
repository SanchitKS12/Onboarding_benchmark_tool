import RadarChart from '../components/RadarChart'
import ScoreCard from '../components/ScoreCard'
import VerdictBanner from '../components/VerdictBanner'
import QuickWinsPanel from '../components/QuickWinsPanel'
import { quickWins } from '../logic/quickWins'

export default function Results({ w }) {
  const { s } = w
  const { dims, scoresA, scoresB, verdict } = s.result
  const weak = verdict.winner === 'a' ? 'b' : 'a'
  const wins = quickWins(dims, weak === 'a' ? scoresA : scoresB)
  return (
    <>
      <VerdictBanner verdict={verdict} nameA={s.appA} nameB={s.appB} />
      <RadarChart dimensions={dims} scoresA={scoresA} scoresB={scoresB} nameA={s.appA} nameB={s.appB} />
      <div className="cols">
        <ScoreCard side="a" name={s.appA} overall={verdict.overallA} scores={scoresA} dimensions={dims} />
        <ScoreCard side="b" name={s.appB} overall={verdict.overallB} scores={scoresB} dimensions={dims} />
      </div>
      <QuickWinsPanel app={weak === 'a' ? s.appA : s.appB} wins={wins} />
      <p className="actions"><button className="btn" onClick={w.reset}>Start a new comparison</button></p>
    </>
  )
}
