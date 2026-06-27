import { Sun, Moon, ScanLine } from 'lucide-react'

export default function Header({ dark, onToggleDark }) {
  return (
    <header className="border-b-2 border-ink/10 dark:border-paper/10">
      <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ScanLine className="w-5 h-5 text-stamp-red" strokeWidth={2.5} />
          <div>
            <p className="font-display font-semibold text-xl leading-none tracking-tight">
              Redline
            </p>
            <p className="font-mono text-[11px] text-ink/50 dark:text-paper/50 leading-none mt-1">
              site audit, marked up
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDark}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-ink/15 dark:border-paper/20 hover:border-stamp-red transition-colors"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  )
}
