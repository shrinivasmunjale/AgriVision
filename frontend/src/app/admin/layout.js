import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Admin Dashboard',
  description: 'Administration panel for AgriVision AI.',
  path: '/admin',
  noIndex: true,
})

export default function AdminLayout({ children }) {
  return children
}
