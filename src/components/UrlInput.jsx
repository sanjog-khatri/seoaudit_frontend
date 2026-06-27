import { useState } from 'react'
import { Search } from 'lucide-react'

export default function UrlInput({ onSubmit, loading }) {
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)

  const isEmpty = touched && value.trim().length === 0

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    if (value.trim().length === 0) return
    onSubmit(value.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <label htmlFor="audit-url" className="block font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-paper/50 mb-2">
        Site under review
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="audit-url"
          type="text"
          inputMode="url"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="https://example.com"
          disabled={loading}
          className={`flex-1 bg-white dark:bg-ink/40 border-2 ${isEmpty ? 'border-stamp-red' : 'border-ink/20 dark:border-paper/20'} focus:border-stamp-red rounded-sm px-4 py-3 font-mono text-base outline-none transition-colors disabled:opacity-60`}
        />
        <button
          type="submit"
          disabled={loading}
          className="shrink-0 inline-flex items-center justify-center gap-2 bg-stamp-red text-white font-semibold px-6 py-3 rounded-sm border-2 border-stamp-red hover:bg-transparent hover:text-stamp-red transition-colors disabled:opacity-60"
        >
          <Search className="w-4 h-4" />
          {loading ? 'Auditing…' : 'Audit site'}
        </button>
      </div>
      {isEmpty && (
        <p className="mt-2 font-mono text-xs text-stamp-red">Enter a URL to audit.</p>
      )}
    </form>
  )
}
