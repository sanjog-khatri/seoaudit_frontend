import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { gradeColors, scoreTier, TIER_CLASSES } from '../utils/format'

const MINI_CARDS = [
  { key: 'performanceScore', label: 'Performance' },
  { key: 'accessibilityScore', label: 'Accessibility' },
  { key: 'bestPracticesScore', label: 'Best Practices' },
  { key: 'seoScore', label: 'SEO' }
]

export default function ScoreCard({ score, grade, pagespeedMobile }) {
  const colors = gradeColors(grade)
  const data = [{ name: 'score', value: score, fill: colors.ring }]

  return (
    <div className="bg-white dark:bg-ink/30 border-2 border-ink/10 dark:border-paper/10 rounded-sm p-6">
      <div className="flex flex-col sm:flex-row items-center gap-8">
        {/* Radial gauge */}
        <div className="relative w-44 h-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={data}
              innerRadius="72%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              barSize={14}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar background dataKey="value" cornerRadius={8} fill={data[0].fill} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold">{score}</span>
            <span className="font-mono text-xs text-ink/40 dark:text-paper/40">/ 100</span>
          </div>
        </div>

        {/* Grade stamp -- the signature element */}
        <div className="flex flex-col items-center gap-2">
          <div
            className={`wobble-ring animate-stamp-in -rotate-3 w-24 h-24 flex items-center justify-center border-[5px] ${colors.border}`}
          >
            <span className={`font-display font-bold text-5xl ${colors.text}`}>{grade}</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink/40 dark:text-paper/40">
            overall grade
          </span>
        </div>

        {/* Mini PageSpeed cards */}
        <div className="grid grid-cols-2 gap-3 flex-1 w-full">
          {MINI_CARDS.map(({ key, label }) => {
            const value = pagespeedMobile?.[key]
            const tier = scoreTier(value)
            const tierClass = TIER_CLASSES[tier]
            return (
              <div key={key} className="border border-ink/10 dark:border-paper/10 rounded-sm p-3">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                  {label}
                </p>
                <p className={`font-mono text-2xl font-bold ${tierClass.text}`}>
                  {value === null || value === undefined ? '—' : Math.round(value)}
                </p>
                <div className="mt-1 h-1 rounded-full bg-ink/10 dark:bg-paper/10 overflow-hidden">
                  <div
                    className={`h-full ${tierClass.bar}`}
                    style={{ width: `${value || 0}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
