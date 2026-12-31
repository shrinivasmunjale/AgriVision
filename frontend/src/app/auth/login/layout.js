import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Sign In',
  description:
    'Sign in to your AgriVision AI account to scan tomato leaves, review diagnosis history, and download PDF reports.',
  path: '/auth/login',
})

export default function LoginLayout({ children }) {
  return children
}
