import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import CheckItem from './CheckItem'
import { tally } from '../utils/format'

// items: [{ label, result }]
export default function AuditSection({ title, items, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const counts = tally(items)

  return (
    <section className="bg-white dark:bg-ink/30 border-2 border-ink/10 dark:border-paper/10 rounded-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4"
      >
        <span className="font-display font-semibold text-lg text-left">{title}</span>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-ink/50 dark:text-paper/50">
            {counts.fail > 0 && <span className="text-stamp-red">{counts.fail} fail</span>}
            {counts.warning > 0 && <span className="text-stamp-amber">{counts.warning} warn</span>}
            {counts.pass > 0 && <span className="text-stamp-green">{counts.pass} pass</span>}
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-2 border-t border-ink/10 dark:border-paper/10">
          {items.map(({ label, result }) => (
            <CheckItem key={label} label={label} result={result} />
          ))}
        </div>
      )}
    </section>
  )
}
