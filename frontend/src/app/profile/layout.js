import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Profile',
  description: 'Manage your AgriVision AI account settings.',
  path: '/profile',
  noIndex: true,
})

export default function ProfileLayout({ children }) {
  return children
}
