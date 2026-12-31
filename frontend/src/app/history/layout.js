import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Scan History',
  description: 'Review your past tomato leaf scans and downloadable PDF reports.',
  path: '/history',
  noIndex: true,
})

export default function HistoryLayout({ children }) {
  return children
}
