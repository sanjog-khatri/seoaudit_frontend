import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts'

const CARD = 'bg-white dark:bg-ink/30 border-2 border-ink/10 dark:border-paper/10 rounded-sm p-5'
const TITLE = 'font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-paper/50 mb-3'

// h1Status comes in as a pass/warning/fail string -- the backend only
// exposes an H1 *count* inside the warning message text for the
// multiple-H1 case, not as a number, so this is approximated as 0/1.
export function HeadingsBarChart({ h1Status, h2Count, h3Count }) {
  const data = [
    { name: 'H1', count: h1Status === 'fail' ? 0 : 1 },
    { name: 'H2', count: h2Count },
    { name: 'H3', count: h3Count }
  ]
  return (
    <div className={CARD}>
      <p className={TITLE}>Heading structure</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(18,22,27,0.08)" horizontal={false} />
          <XAxis type="number" allowDecimals={false} stroke="rgba(18,22,27,0.4)" fontSize={11} />
          <YAxis dataKey="name" type="category" stroke="rgba(18,22,27,0.4)" fontSize={12} width={32} />
          <Tooltip />
          <Bar dataKey="count" fill="#3A5FC4" radius={[0, 4, 4, 0]} barSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LinksPieChart({ internal, external }) {
  const data = [
    { name: 'Internal', value: internal },
    { name: 'External', value: external }
  ]
  const colors = ['#3A5FC4', '#E2A33B']
  return (
    <div className={CARD}>
      <p className={TITLE}>Links breakdown</p>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ScoreRadarChart({ breakdown }) {
  const data = Object.entries(breakdown).map(([category, score]) => ({ category, score }))
  return (
    <div className={CARD}>
      <p className={TITLE}>Score by category</p>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(18,22,27,0.12)" />
          <PolarAngleAxis dataKey="category" fontSize={11} stroke="rgba(18,22,27,0.5)" />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar dataKey="score" stroke="#C5283D" fill="#C5283D" fillOpacity={0.25} />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
