import { useState } from 'react'
import useWizardState from './hooks/useWizardState'
import StepIndicator from './components/StepIndicator'
import CategorySelect from './pages/CategorySelect'
import AppInput from './pages/AppInput'
import Processing from './pages/Processing'
import Results from './pages/Results'
import History from './pages/History'

export default function App() {
  const w = useWizardState()
  const [view, setView] = useState('wizard')
  const { step } = w.s
  return (
    <div className="wrap">
      <header className="top">
        <strong className="brand">Onboarding Benchmark</strong>
        <button className="btn ghost" onClick={() => setView(view === 'wizard' ? 'history' : 'wizard')}>
          {view === 'wizard' ? 'Past audits' : 'Back to benchmark'}
        </button>
      </header>
      {view === 'history' ? <History /> : (
        <>
          <StepIndicator step={step} />
          {step === 0 && <CategorySelect onPick={w.pickCategory} />}
          {step === 1 && <AppInput w={w} />}
          {step === 2 && <Processing w={w} />}
          {step === 3 && <Results w={w} />}
        </>
      )}
    </div>
  )
}
