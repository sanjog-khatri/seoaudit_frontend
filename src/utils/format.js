// Central place for the visual language of a "stamp": every status in the
// app (pass / warning / fail / info) maps to one literal set of Tailwind
// classes here, so components never have to build class names dynamically.

export const STAMP = {
  pass: {
    label: 'PASS',
    text: 'text-stamp-green',
    border: 'border-stamp-green',
    bg: 'bg-stamp-green/10'
  },
  warning: {
    label: 'WARN',
    text: 'text-stamp-amber',
    border: 'border-stamp-amber',
    bg: 'bg-stamp-amber/10'
  },
  fail: {
    label: 'FAIL',
    text: 'text-stamp-red',
    border: 'border-stamp-red',
    bg: 'bg-stamp-red/10'
  },
  info: {
    label: 'INFO',
    text: 'text-stamp-blue',
    border: 'border-stamp-blue',
    bg: 'bg-stamp-blue/10'
  },
  unknown: {
    label: 'N/A',
    text: 'text-slate-400',
    border: 'border-slate-400',
    bg: 'bg-slate-400/10'
  }
}

// Literal per-letter mapping, matching the spec exactly:
// A = green, B = blue, C = yellow/amber, D = orange, F = red
export const GRADE = {
  A: { ring: '#2F9E5B', text: 'text-stamp-green', border: 'border-stamp-green' },
  B: { ring: '#3A5FC4', text: 'text-stamp-blue', border: 'border-stamp-blue' },
  C: { ring: '#E2A33B', text: 'text-stamp-amber', border: 'border-stamp-amber' },
  D: { ring: '#D97706', text: 'text-orange-600', border: 'border-orange-600' },
  F: { ring: '#C5283D', text: 'text-stamp-red', border: 'border-stamp-red' }
}

export function gradeColors(grade) {
  return GRADE[grade] || GRADE.F
}

// Lighthouse-style thresholds for the four mini PageSpeed cards (0-100 scores)
export function scoreTier(score) {
  if (score === null || score === undefined || Number.isNaN(score)) return 'unknown'
  if (score >= 90) return 'good'
  if (score >= 50) return 'mid'
  return 'poor'
}

export const TIER_CLASSES = {
  good: { text: 'text-stamp-green', bar: 'bg-stamp-green' },
  mid: { text: 'text-stamp-amber', bar: 'bg-stamp-amber' },
  poor: { text: 'text-stamp-red', bar: 'bg-stamp-red' },
  unknown: { text: 'text-slate-400', bar: 'bg-slate-300' }
}

// Pulls the leading number out of PageSpeed displayValue strings like
// "2.1 s", "0.05", "180 ms" so we can rate them ourselves -- the backend
// only forwards the raw Lighthouse displayValue, not a rating.
export function parseNumeric(displayValue) {
  if (!displayValue || typeof displayValue !== 'string') return null
  const match = displayValue.match(/[\d.]+/)
  return match ? parseFloat(match[0]) : null
}

export function vitalsRating(metric, displayValue) {
  const num = parseNumeric(displayValue)
  if (num === null) return 'unknown'

  if (metric === 'LCP') {
    if (num <= 2.5) return 'good'
    if (num <= 4) return 'needs-improvement'
    return 'poor'
  }
  if (metric === 'CLS') {
    if (num <= 0.1) return 'good'
    if (num <= 0.25) return 'needs-improvement'
    return 'poor'
  }
  if (metric === 'INP') {
    if (num <= 200) return 'good'
    if (num <= 500) return 'needs-improvement'
    return 'poor'
  }
  return 'unknown'
}

export const VITALS_RATING_TO_STAMP = {
  good: 'pass',
  'needs-improvement': 'warning',
  poor: 'fail',
  unknown: 'unknown'
}

export const VITALS_RATING_LABEL = {
  good: 'Good',
  'needs-improvement': 'Needs improvement',
  poor: 'Poor',
  unknown: 'Unknown'
}

// Tally pass/warning/fail counts for an AuditSection header summary.
// Items with status "info" aren't graded, so they're excluded from the tally.
export function tally(items) {
  const counts = { pass: 0, warning: 0, fail: 0 }
  items.forEach(({ result }) => {
    if (result && counts[result.status] !== undefined) {
      counts[result.status] += 1
    }
  })
  return counts
}
