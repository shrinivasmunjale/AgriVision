import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Find answers about how AgriVision AI detects tomato leaf diseases, supported crops, scan privacy, and downloadable PDF reports.',
  path: '/faq',
})

export default function FaqLayout({ children }) {
  return children
}
