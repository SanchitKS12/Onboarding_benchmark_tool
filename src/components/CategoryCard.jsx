export default function CategoryCard({ category, onPick }) {
  return (
    <button className="cat" onClick={() => onPick(category.id)}>
      <h3>{category.label}</h3>
      <span>{category.blurb}</span>
    </button>
  )
}
