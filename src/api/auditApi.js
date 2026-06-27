import axios from 'axios'

// Matches the backend exactly: POST /api/audit -> { url }
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function runAudit(url) {
  try {
    const { data } = await axios.post(
      `${BASE_URL}/api/audit`,
      { url },
      // Backend allows up to ~25s for the scrape and ~70s for PageSpeed,
      // plus several smaller robots.txt/sitemap checks in between --
      // 130s gives real headroom above that worst case.
      { timeout: 130000 }
    )
    return data
  } catch (err) {
    // Surface the backend's own error message when it's available
    const serverMessage = err.response?.data?.message || err.response?.data?.error
    throw new Error(serverMessage || err.message || 'Failed to reach the audit server')
  }
}
