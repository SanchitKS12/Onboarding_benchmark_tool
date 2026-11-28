import QuestionField from './QuestionField'

export default function DynamicQuestionForm({ questions, answers, onAnswer }) {
  return questions.map((q) => (
    <QuestionField key={q.id} question={q} value={answers[q.id]} onChange={(v) => onAnswer(q.id, v)} />
  ))
}
