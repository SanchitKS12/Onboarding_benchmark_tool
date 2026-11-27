import { useState } from 'react'

const fresh = { step: 0, categoryId: null, appA: '', appB: '', answers: { a: {}, b: {} }, result: null }

export default function useWizardState() {
  const [s, set] = useState(fresh)
  const patch = (p) => set((x) => ({ ...x, ...p }))
  return {
    s,
    pickCategory: (id) => set({ ...fresh, categoryId: id, step: 1 }),
    setApp: (side, v) => patch({ [side === 'a' ? 'appA' : 'appB']: v }),
    setAnswer: (side, qid, v) => set((x) => ({ ...x, answers: { ...x.answers, [side]: { ...x.answers[side], [qid]: v } } })),
    go: (step) => patch({ step }),
    setResult: (result) => patch({ result, step: 3 }),
    reset: () => set(fresh),
  }
}
