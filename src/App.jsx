import { useEffect, useState } from 'react'
import Header from './components/Header'
import UrlInput from './components/UrlInput'
import LoadingState from './components/LoadingState'
import ScoreCard from './components/ScoreCard'
import CoreWebVitals from './components/CoreWebVitals'
import { HeadingsBarChart, LinksPieChart, ScoreRadarChart } from './components/Charts'
import AuditSection from './components/AuditSection'
import { runAudit } from './api/auditApi'
import { exportAuditPdf } from './utils/exportPdf'
import { FileDown, AlertTriangle } from 'lucide-react'

const LOADING_MESSAGES = [
  'Fetching page…',
  'Reading meta tags…',
  'Checking heading structure…',
  'Counting links…',
  'Looking for structured data…',
  'Checking robots.txt and sitemap…',
  'Running PageSpeed Insights…',
  'Slower sites can take a minute or two…',
  'Marking up the report…'
]

const MIN_LOADING_MS = 1500

const LABELS = {
  meta: {
    title: 'Title Tag',
    metaDescription: 'Meta Description',
    openGraph: 'Open Graph Tags',
    twitterCard: 'Twitter Card',
    canonical: 'Canonical Tag',
    robotsMeta: 'Robots Meta Tag',
    viewport: 'Viewport Tag'
  },
  headings: {
    h1: 'H1 Tag',
    h2s: 'H2 Headings',
    h3s: 'H3 Headings',
    hierarchy: 'Heading Hierarchy'
  },
  images: {
    altTexts: 'Image Alt Text',
    count: 'Total Images',
    lazyLoading: 'Lazy Loading',
    dimensions: 'Image Dimensions'
  },
  links: {
    internal: 'Internal Links',
    external: 'External Links',
    noopener: 'External Link Security',
    genericAnchors: 'Anchor Text Quality',
    brokenAnchors: 'Broken Anchor Links'
  },
  technical: {
    https: 'HTTPS',
    robotsTxt: 'robots.txt',
    sitemap: 'sitemap.xml',
    wwwRedirect: 'WWW Redirect'
  }
}

function buildItems(group, labels) {
  return Object.entries(labels).map(([key, label]) => ({ label, result: group[key] }))
}

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('redline-theme') === 'dark')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [auditData, setAuditData] = useState(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('redline-theme', dark ? 'dark' : 'light')
  }, [dark])

  async function handleAudit(url) {
    setLoading(true)
    setError(null)
    setAuditData(null)

    const started = Date.now()
    try {
      const data = await runAudit(url)
      const elapsed = Date.now() - started
      if (elapsed < MIN_LOADING_MS) {
        await new Promise((r) => setTimeout(r, MIN_LOADING_MS - elapsed))
      }
      setAuditData(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const sd = auditData?.structuredData
  const structuredDataItem = sd && {
    label: 'JSON-LD Schema',
    result: sd.found
      ? {
          status: sd.invalidCount > 0 ? 'warning' : 'pass',
          message:
            `${sd.count} schema${sd.count === 1 ? '' : 's'} found: ${sd.schemas.join(', ')}` +
            (sd.invalidCount > 0 ? ` — ${sd.invalidCount} block(s) had validation issues` : ''),
          fix:
            sd.invalidCount > 0
              ? sd.invalidSchemas.map((s) => s.error).join('; ')
              : null
        }
      : {
          status: 'fail',
          message: 'No structured data found',
          fix: 'Add JSON-LD structured data (e.g. Article, Organization, Product) to help search engines understand the page.'
        }
  }

  return (
    <div className="min-h-screen">
      <Header dark={dark} onToggleDark={() => setDark((d) => !d)} />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="ledger-bg rounded-sm py-12 px-4 sm:px-10 mb-12 text-center">
          <h1 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight mb-3">
            Get your site marked up.
          </h1>
          <p className="text-ink/60 dark:text-paper/60 max-w-md mx-auto mb-8">
            Paste a URL. Redline scans it like an auditor with a red pen — score,
            grade, and exactly what to fix.
          </p>
          <UrlInput onSubmit={handleAudit} loading={loading} />
        </section>

        {loading && <LoadingState messages={LOADING_MESSAGES} />}

        {error && (
          <div className="flex items-start gap-3 bg-stamp-red/10 border-2 border-stamp-red text-stamp-red rounded-sm p-4 mb-10">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Couldn't complete the audit</p>
              <p className="font-mono text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {auditData?.warnings?.length > 0 && !loading && (
          <div className="flex items-start gap-3 bg-stamp-amber/10 border-2 border-stamp-amber text-stamp-amber rounded-sm p-4 mb-10">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              {auditData.warnings.map((w, i) => (
                <p key={i} className="font-mono text-sm">{w}</p>
              ))}
            </div>
          </div>
        )}

        {auditData && !loading && (
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-mono text-sm text-ink/60 dark:text-paper/60">
                {auditData.url} → {auditData.scrapeMeta?.statusCode ?? '—'} ·{' '}
                {new Date(auditData.timestamp).toLocaleString()}
                {typeof auditData.auditDuration === 'number' && (
                  <> · audited in {(auditData.auditDuration / 1000).toFixed(1)}s</>
                )}
              </p>
              <button
                type="button"
                onClick={() => exportAuditPdf(auditData)}
                className="self-start sm:self-auto inline-flex items-center gap-2 font-mono text-sm border-2 border-ink/20 dark:border-paper/20 hover:border-stamp-red px-4 py-2 rounded-sm transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download report
              </button>
            </div>

            <ScoreCard
              score={auditData.overallScore.score}
              grade={auditData.overallScore.grade}
              pagespeedMobile={auditData.pageSpeed.mobile}
            />

            <CoreWebVitals vitals={auditData.pageSpeed.mobile?.coreWebVitals} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <HeadingsBarChart
                h1Status={auditData.checks.headings.h1.status}
                h2Count={auditData.checks.headings.h2s.count ?? 0}
                h3Count={auditData.checks.headings.h3s.count ?? 0}
              />
              <LinksPieChart
                internal={auditData.checks.links.internal.count}
                external={auditData.checks.links.external.count}
              />
              <ScoreRadarChart breakdown={auditData.overallScore.breakdown} />
            </div>

            <div className="space-y-4">
              <h2 className="font-display font-semibold text-2xl">Findings</h2>
              <AuditSection title="Meta Tags" items={buildItems(auditData.checks.meta, LABELS.meta)} defaultOpen />
              <AuditSection title="Headings" items={buildItems(auditData.checks.headings, LABELS.headings)} />
              <AuditSection title="Images" items={buildItems(auditData.checks.images, LABELS.images)} />
              <AuditSection title="Links" items={buildItems(auditData.checks.links, LABELS.links)} />
              <AuditSection title="Structured Data" items={structuredDataItem ? [structuredDataItem] : []} />
              <AuditSection title="Technical" items={buildItems(auditData.checks.technical, LABELS.technical)} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
