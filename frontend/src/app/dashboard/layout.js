import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Dashboard',
  description: 'View your AgriVision AI tomato crop monitoring dashboard and recent scans.',
  path: '/dashboard',
  noIndex: true,
})

export default function DashboardLayout({ children }) {
  return children
}
