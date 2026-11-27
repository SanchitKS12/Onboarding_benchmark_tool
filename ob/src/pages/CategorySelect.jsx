import { useEffect, useState } from 'react'
import { getCategories } from '../services/dataService'
import CategoryCard from '../components/CategoryCard'

export default function CategorySelect({ onPick }) {
  const [cats, setCats] = useState([])
  useEffect(() => { getCategories().then(setCats) }, [])
  return (
    <>
      <h1>Which kind of app are you comparing?</h1>
      <p className="lede">Your choice sets the questions and what good onboarding means.</p>
      <div className="grid">{cats.map((c) => <CategoryCard key={c.id} category={c} onPick={onPick} />)}</div>
    </>
  )
}
