import { overall } from './scoring'

export function buildVerdict(dims, sa, sb, nameA, nameB) {
  const overallA = overall(sa), overallB = overall(sb)
  const winner = overallA === overallB ? null : overallA > overallB ? 'a' : 'b'
  const leads = (x, y) => dims.filter((d) => x[d.id] > y[d.id]).map((d) => d.label.toLowerCase())
  const part = (name, l) => (l.length ? `${name} leads on ${l.join(' and ')}` : null)
  const headline = [part(nameA, leads(sa, sb)), part(nameB, leads(sb, sa))].filter(Boolean).join('. ') || 'Both apps score the same on every dimension'
  return { winner, overallA, overallB, headline }
}
