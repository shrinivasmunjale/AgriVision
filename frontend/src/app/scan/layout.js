import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Scan Tomato Leaves',
  description:
    'Upload tomato leaf photos to run AI-powered disease detection and download PDF scan reports inside your AgriVision AI account.',
  path: '/scan',
  noIndex: true,
})

export default function ScanLayout({ children }) {
  return children
}
