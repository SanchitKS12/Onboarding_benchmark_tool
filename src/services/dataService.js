// The only file the UI imports for data. Swap backends with VITE_DATA_BACKEND.
const load = import.meta.env.VITE_DATA_BACKEND === 'supabase'
  ? () => import('./supabaseAdapter.js')
  : () => import('./localAdapter.js')

const call = (name) => async (...args) => (await load())[name](...args)

export const getCategories = call('getCategories')
export const getQuestions = call('getQuestions')
export const getApps = call('getApps')
export const getDimensions = call('getDimensions')
export const saveAudit = call('saveAudit')
export const listAudits = call('listAudits')
