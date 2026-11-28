import { useEffect, useState } from 'react'
import { getQuestions, getApps } from '../services/dataService'
import AppAutocomplete from '../components/AppAutocomplete'
import DynamicQuestionForm from '../components/DynamicQuestionForm'
import ScreenshotUpload from '../components/ScreenshotUpload'

export default function AppInput({ w }) {
  const { s } = w
  const [qs, setQs] = useState([])
  const [apps, setApps] = useState([])
  useEffect(() => { getQuestions(s.categoryId).then(setQs); getApps(s.categoryId).then(setApps) }, [s.categoryId])

  const done = (side) => qs.length > 0 && qs.every((q) => s.answers[side][q.id] !== undefined && s.answers[side][q.id] !== '')
  const distinct = s.appA.trim() && s.appB.trim() && s.appA.trim().toLowerCase() !== s.appB.trim().toLowerCase()
  const ready = distinct && done('a') && done('b')

  return (
    <>
      <h2>Describe each app's first-run experience</h2>
      <div className="cols">
        {['a', 'b'].map((side) => (
          <section key={side} className={`panel ${side}`}>
            <AppAutocomplete id={side} label={side === 'a' ? 'First app' : 'Second app'} options={apps}
              value={side === 'a' ? s.appA : s.appB} onChange={(v) => w.setApp(side, v)} />
            <DynamicQuestionForm questions={qs} answers={s.answers[side]} onAnswer={(q, v) => w.setAnswer(side, q, v)} />
            <ScreenshotUpload />
          </section>
        ))}
      </div>
      {!ready && <p className="hint">Name two different apps and answer every question to continue.</p>}
      <p className="actions">
        <button className="btn ghost" onClick={() => w.go(0)}>Change category</button>
        <button className="btn" disabled={!ready} onClick={() => w.go(2)}>Run benchmark</button>
      </p>
    </>
  )
}
