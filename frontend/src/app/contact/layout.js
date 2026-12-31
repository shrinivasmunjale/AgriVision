import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Contact the AgriVision AI team with questions, feedback, or support requests regarding tomato leaf disease detection.',
  path: '/contact',
})

export default function ContactLayout({ children }) {
  return children
}
