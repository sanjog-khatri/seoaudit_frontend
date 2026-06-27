import { useEffect, useState } from 'react'

// A little scan-line sweeps down a stylized "page" while status messages
// rotate underneath -- the felt sense of the crawler actually doing work.
export default function LoadingState({ messages }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length)
    }, 1100)
    return () => clearInterval(id)
  }, [messages.length])

  return (
    <div className="flex flex-col items-center justify-center gap-5 py-16">
      <div className="relative w-20 h-26 bg-white dark:bg-ink/40 border-2 border-ink/20 dark:border-paper/20 rounded-sm overflow-hidden" style={{ height: '6.5rem' }}>
        <div className="absolute inset-x-0 top-3 h-px bg-ink/10 dark:bg-paper/10" />
        <div className="absolute inset-x-0 top-6 h-px bg-ink/10 dark:bg-paper/10" />
        <div className="absolute inset-x-0 top-9 h-px bg-ink/10 dark:bg-paper/10" />
        <div className="absolute inset-x-0 top-12 h-px bg-ink/10 dark:bg-paper/10" />
        <div className="absolute left-0 right-0 h-0.5 bg-stamp-red animate-scan-sweep" />
      </div>
      <p className="font-mono text-sm text-ink/70 dark:text-paper/70 tracking-tight">
        {messages[index]}
      </p>
    </div>
  )
}
