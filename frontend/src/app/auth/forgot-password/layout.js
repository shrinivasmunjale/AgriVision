import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Forgot Password',
  description: 'Reset your AgriVision AI account password.',
  path: '/auth/forgot-password',
  noIndex: true,
})

export default function ForgotPasswordLayout({ children }) {
  return children
}
