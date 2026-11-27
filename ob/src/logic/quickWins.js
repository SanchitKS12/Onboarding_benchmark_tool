// The weaker app's lowest-scoring dimensions, each with its fix.
export function quickWins(dims, scores, n = 3) {
  return dims
    .map((d) => ({ dimension: d.label, score: scores[d.id] ?? 0, tip: d.tip }))
    .sort((x, y) => x.score - y.score)
    .slice(0, n)
}
