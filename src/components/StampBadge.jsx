import { STAMP } from '../utils/format'

// The signature visual motif of the app: a status reads like a rubber
// stamp pressed onto the report, not a generic colored chip.
export default function StampBadge({ status, label, size = 'sm', className = '' }) {
  const s = STAMP[status] || STAMP.unknown
  const sizing = size === 'lg' ? 'px-3 py-1 text-xs' : 'px-2 py-0.5 text-[10px]'

  return (
    <span
      className={`inline-flex items-center justify-center ${sizing} border-2 ${s.border} ${s.text} ${s.bg} font-mono font-bold uppercase tracking-wider rounded-sm -rotate-2 select-none ${className}`}
    >
      {label || s.label}
    </span>
  )
}
