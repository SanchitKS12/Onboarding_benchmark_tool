import { useEffect, useState } from 'react'
import { getQuestions, getDimensions, saveAudit } from '../services/dataService'
import { scoreApp } from '../logic/scoring'
import { buildVerdict } from '../logic/verdict'

const STEPS = ['Comparing flows', 'Scoring friction points', 'Generating verdict']

export default function Processing({ w }) {
  const { s } = w
  const [i, setI] = useState(0)

  useEffect(() => {
    let cancelled = false
    const tick = setInterval(() => setI((n) => Math.min(n + 1, STEPS.length - 1)), 800)
    ;(async () => {
      const [qs, dims] = await Promise.all([getQuestions(s.categoryId), getDimensions()])
      const scoresA = scoreApp(qs, s.answers.a)
      const scoresB = scoreApp(qs, s.answers.b)
      const verdict = buildVerdict(dims, scoresA, scoresB, s.appA, s.appB)
      try { await saveAudit({ categoryId: s.categoryId, appA: s.appA, appB: s.appB, answers: s.answers, scoresA, scoresB, verdict }) }
      catch (e) { console.warn('Could not save audit', e) }
      await new Promise((r) => setTimeout(r, 2400)) // deliberate pause so the steps are readable
      if (!cancelled) w.setResult({ dims, scoresA, scoresB, verdict })
    })()
    return () => { cancelled = true; clearInterval(tick) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="loader" role="status" aria-live="polite">
      <h2>Running your benchmark</h2>
      <ol>{STEPS.map((t, k) => <li key={t} className={k <= i ? 'on' : ''}>{t}</li>)}</ol>
    </div>
  )
}
