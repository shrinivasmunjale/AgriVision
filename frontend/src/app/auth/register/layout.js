import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Create Account',
  description:
    'Create a free AgriVision AI account to upload tomato leaf photos, track crop scans, and access PDF diagnosis reports.',
  path: '/auth/register',
})

export default function RegisterLayout({ children }) {
  return children
}
