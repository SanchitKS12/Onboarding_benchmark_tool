import { createClient } from '@supabase/supabase-js'

const db = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
const ok = ({ data, error }) => { if (error) throw error; return data }

export const getCategories = async () => ok(await db.from('categories').select('id,label,blurb').order('position'))
export const getDimensions = async () => ok(await db.from('scoring_rules').select('id,label,tip').order('position'))
export const getApps = async (id) => ok(await db.from('apps').select('name').eq('category_id', id)).map((r) => r.name)

export async function getQuestions(id) {
  const rows = ok(await db.from('questions').select('*').eq('category_id', id).order('position'))
  return rows.map((q) => ({ id: q.id, dimension: q.dimension_id, label: q.label, type: q.type, goodWhen: q.good_when, invert: q.invert }))
}

export async function saveAudit(a) {
  const audit = ok(await db.from('audits').insert({ category_id: a.categoryId, app_a: a.appA, app_b: a.appB }).select().single())
  const rows = ['a', 'b'].flatMap((side) =>
    Object.entries(a.answers[side]).map(([qid, v]) => ({ audit_id: audit.id, side, question_id: qid, value: String(v) })))
  ok(await db.from('answers').insert(rows))
  ok(await db.from('results').insert({ audit_id: audit.id, scores_a: a.scoresA, scores_b: a.scoresB, winner: a.verdict.winner, headline: a.verdict.headline }))
  return audit
}

export async function listAudits() {
  const rows = ok(await db.from('audits').select('id,category_id,app_a,app_b,created_at,results(winner,headline)').order('created_at', { ascending: false }).limit(50))
  return rows.map((r) => ({
    id: r.id, categoryId: r.category_id, appA: r.app_a, appB: r.app_b, createdAt: r.created_at,
    verdict: { headline: [].concat(r.results ?? [])[0]?.headline },
  }))
}
