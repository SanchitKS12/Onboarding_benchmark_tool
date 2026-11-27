import categories from '../data/categories.json'
import questions from '../data/questions.json'
import rules from '../data/scoringRules.json'
import apps from '../data/apps.json'

const KEY = 'ob_audits'

export const getCategories = async () => categories
export const getQuestions = async (id) => questions[id] ?? []
export const getApps = async (id) => apps[id] ?? []
export const getDimensions = async () => rules.dimensions

export async function listAudits() {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch { return [] }
}

export async function saveAudit(audit) {
  const row = { ...audit, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  try { localStorage.setItem(KEY, JSON.stringify([row, ...(await listAudits())])) } catch { /* storage full or blocked */ }
  return row
}
