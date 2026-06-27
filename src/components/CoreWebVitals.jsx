import StampBadge from './StampBadge'
import { vitalsRating, VITALS_RATING_TO_STAMP, VITALS_RATING_LABEL } from '../utils/format'

const METRICS = [
  { key: 'LCP', label: 'Largest Contentful Paint' },
  { key: 'CLS', label: 'Cumulative Layout Shift' },
  { key: 'INP', label: 'Interaction to Next Paint' }
]

export default function CoreWebVitals({ vitals }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {METRICS.map(({ key, label }) => {
        const value = vitals?.[key] ?? 'N/A'
        const rating = vitalsRating(key, value)
        return (
          <div key={key} className="bg-white dark:bg-ink/30 border-2 border-ink/10 dark:border-paper/10 rounded-sm p-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink/50 dark:text-paper/50">
              {key}
            </p>
            <p className="font-display font-semibold text-2xl mt-1">{value}</p>
            <p className="text-xs text-ink/50 dark:text-paper/50 mt-0.5 mb-3">{label}</p>
            <StampBadge status={VITALS_RATING_TO_STAMP[rating]} label={VITALS_RATING_LABEL[rating]} />
          </div>
        )
      })}
    </div>
  )
}
