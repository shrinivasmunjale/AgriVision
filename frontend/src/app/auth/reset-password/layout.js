import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Reset Password',
  description: 'Set a new password for your AgriVision AI account.',
  path: '/auth/reset-password',
  noIndex: true,
})

export default function ResetPasswordLayout({ children }) {
  return children
}
