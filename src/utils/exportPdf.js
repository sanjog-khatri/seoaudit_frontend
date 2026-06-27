import { jsPDF } from 'jspdf'

const LABELS = {
  title: 'Title Tag',
  metaDescription: 'Meta Description',
  openGraph: 'Open Graph Tags',
  twitterCard: 'Twitter Card',
  canonical: 'Canonical Tag',
  robotsMeta: 'Robots Meta Tag',
  viewport: 'Viewport Tag',
  h1: 'H1 Tag',
  hierarchy: 'Heading Hierarchy',
  altTexts: 'Image Alt Text',
  dimensions: 'Image Dimensions',
  lazyLoading: 'Lazy Loading',
  noopener: 'External Link Security',
  genericAnchors: 'Anchor Text Quality',
  brokenAnchors: 'Broken Anchor Links',
  https: 'HTTPS',
  robotsTxt: 'robots.txt',
  sitemap: 'sitemap.xml'
}

// Flattens every check with a `fix` worth printing -- this includes the
// standard pass/warning/fail checks, plus the occasional info-status check
// (e.g. checkImageDimensions) that still carries a `fix`.
function flattenChecks(checks) {
  const rows = []
  Object.entries(checks).forEach(([, group]) => {
    Object.entries(group).forEach(([key, result]) => {
      if (!result) return
      const graded = result.status === 'pass' || result.status === 'warning' || result.status === 'fail'
      const infoWithFix = result.status === 'info' && Boolean(result.fix)
      if (graded || infoWithFix) {
        rows.push({ label: LABELS[key] || key, ...result })
      }
    })
  })
  return rows
}

export function exportAuditPdf(auditData) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const margin = 48
  let y = margin

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  doc.text('Redline — SEO Audit Report', margin, y)
  y += 22

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text(auditData.url, margin, y)
  y += 14
  doc.text(`Audited: ${new Date(auditData.timestamp).toLocaleString()}`, margin, y)
  y += 24

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(14)
  doc.text(`Overall score: ${auditData.overallScore.score} / 100   (Grade ${auditData.overallScore.grade})`, margin, y)
  y += 20

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  Object.entries(auditData.overallScore.breakdown).forEach(([category, score]) => {
    doc.text(`${category}: ${score}/100`, margin, y)
    y += 14
  })
  y += 10

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Findings', margin, y)
  y += 18

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)

  const rows = flattenChecks(auditData.checks)
  rows.forEach((row) => {
    if (y > 760) {
      doc.addPage()
      y = margin
    }
    doc.setFont('helvetica', 'bold')
    doc.text(`[${row.status.toUpperCase()}] ${row.label}`, margin, y)
    y += 13
    doc.setFont('helvetica', 'normal')
    const messageLines = doc.splitTextToSize(row.message, 500)
    doc.text(messageLines, margin + 10, y)
    y += messageLines.length * 12

    if (row.fix) {
      const fixLines = doc.splitTextToSize(`Fix: ${row.fix}`, 500)
      doc.setFont('helvetica', 'italic')
      doc.text(fixLines, margin + 10, y)
      y += fixLines.length * 12
    }
    y += 8
  })

  const domain = (() => {
    try {
      return new URL(auditData.url).hostname
    } catch {
      return 'site'
    }
  })()

  doc.save(`redline-audit-${domain}.pdf`)
}
