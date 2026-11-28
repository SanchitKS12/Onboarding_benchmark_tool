// Each answer becomes 0-100. Higher is always better.
export function scoreQuestion(q, v) {
  if (v === undefined || v === '') return null
  if (q.type === 'rating') { const s = ((v - 1) / 4) * 100; return q.invert ? 100 - s : s }
  if (q.type === 'number') return Math.max(0, 100 - v * 10)
  return v === q.goodWhen ? 100 : 0
}

export function scoreApp(questions, answers) {
  const byDim = {}
  questions.forEach((q) => {
    const s = scoreQuestion(q, answers[q.id])
    if (s !== null) (byDim[q.dimension] ??= []).push(s)
  })
  return Object.fromEntries(Object.entries(byDim).map(([d, a]) => [d, Math.round(a.reduce((x, y) => x + y, 0) / a.length)]))
}

export const overall = (scores) => {
  const v = Object.values(scores)
  return v.length ? Math.round(v.reduce((x, y) => x + y, 0) / v.length) : 0
}
