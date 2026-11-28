import { RadarChart as Chart, PolarGrid, PolarAngleAxis, Radar, Legend, ResponsiveContainer } from 'recharts'

export default function RadarChart({ dimensions, scoresA, scoresB, nameA, nameB }) {
  const data = dimensions.map((d) => ({ dim: d.label, A: scoresA[d.id] ?? 0, B: scoresB[d.id] ?? 0 }))
  return (
    <div className="radar" role="img" aria-label={`Radar chart comparing ${nameA} and ${nameB}`}>
      <ResponsiveContainer>
        <Chart data={data} outerRadius="72%">
          <PolarGrid stroke="#C5D0D8" />
          <PolarAngleAxis dataKey="dim" tick={{ fill: '#10222B', fontSize: 14 }} />
          <Radar name={nameA} dataKey="A" stroke="#0B7A75" fill="#0B7A75" fillOpacity={0.3} strokeWidth={2.5} />
          <Radar name={nameB} dataKey="B" stroke="#B8326B" fill="#B8326B" fillOpacity={0.3} strokeWidth={2.5} />
          <Legend />
        </Chart>
      </ResponsiveContainer>
    </div>
  )
}
