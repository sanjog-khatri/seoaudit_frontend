import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import StampBadge from './StampBadge'

// Renders any check result coming straight from the backend. Two shapes:
//   graded:  { status: 'pass' | 'warning' | 'fail', message, fix, sitemaps? }
//   info:    { status: 'info', count?, texts?, message?, fix?, content? }
// Some checks (e.g. checkImageDimensions) return status:'info' but still
// include a `fix`, and technical.robotsTxt's pass case carries a
// `sitemaps` array instead of `content` -- both need to stay visible.
function DetailPanel({ result }) {
  return (
    <div className="mt-2 ml-8 space-y-2">
      {result.fix && (
        <div className="pl-3 border-l-2 border-stamp-red/40 font-mono text-xs text-ink/70 dark:text-paper/70 -rotate-[0.3deg]">
          {result.fix}
        </div>
      )}
      {Array.isArray(result.sitemaps) && result.sitemaps.length > 0 && (
        <ul className="space-y-1">
          {result.sitemaps.map((s) => (
            <li key={s} className="font-mono text-[11px] bg-ink/5 dark:bg-paper/10 px-2 py-1 rounded-sm break-all">
              {s}
            </li>
          ))}
        </ul>
      )}
      {result.content && (
        <pre className="p-3 bg-ink/5 dark:bg-paper/10 rounded-sm font-mono text-[11px] whitespace-pre-wrap max-h-40 overflow-y-auto">
          {result.content}
        </pre>
      )}
    </div>
  )
}

export default function CheckItem({ label, result }) {
  const [open, setOpen] = useState(false)

  if (!result) return null

  const hasDetail = Boolean(result.fix) || Boolean(result.content) ||
    (Array.isArray(result.sitemaps) && result.sitemaps.length > 0)

  if (result.status === 'info') {
    return (
      <div className="py-3 border-b border-ink/10 dark:border-paper/10 last:border-b-0">
        <div className="flex items-start justify-between gap-4">
          <span className="text-sm">{label}</span>
          <div className="flex items-start gap-3">
            <div className="text-right">
              {typeof result.count === 'number' && (
                <span className="font-mono text-sm font-semibold">{result.count}</span>
              )}
              {result.message && (
                <span className="font-mono text-sm text-ink/70 dark:text-paper/70">{result.message}</span>
              )}
              {Array.isArray(result.texts) && result.texts.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1 justify-end">
                  {result.texts.map((t, i) => (
                    <span key={i} className="font-mono text-[11px] bg-ink/5 dark:bg-paper/10 px-1.5 py-0.5 rounded-sm">
                      {t.length > 28 ? `${t.slice(0, 28)}…` : t || '(empty)'}
                    </span>
                  ))}
                </div>
              )}
            </div>
            {hasDetail && (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="shrink-0 flex items-center gap-1 font-mono text-xs text-ink/50 dark:text-paper/50 hover:text-stamp-red"
              >
                {result.fix ? 'How to fix' : 'View'}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </div>
        {open && hasDetail && <DetailPanel result={result} />}
      </div>
    )
  }

  return (
    <div className="py-3 border-b border-ink/10 dark:border-paper/10 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <StampBadge status={result.status} />
          <p className="text-sm pt-0.5">{result.message}</p>
        </div>
        {hasDetail && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="shrink-0 flex items-center gap-1 font-mono text-xs text-ink/50 dark:text-paper/50 hover:text-stamp-red"
          >
            {result.fix ? 'How to fix' : 'View'}
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      {open && hasDetail && <DetailPanel result={result} />}
    </div>
  )
}

