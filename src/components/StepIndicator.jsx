const LABELS = ['Category', 'Apps', 'Analysis', 'Result']

export default function StepIndicator({ step }) {
  return (
    <ol className="steps" aria-label="Progress">
      {LABELS.map((l, i) => (
        <li key={l} className={i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}>{l}</li>
      ))}
    </ol>
  )
}
