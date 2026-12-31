import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Tomato Fertilizer Advisor',
  description:
    'Generate tomato crop nutrition and fertilizer schedule references from Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri guidance.',
  path: '/fertilizer-advisor',
})

export default function FertilizerAdvisorLayout({ children }) {
  return children
}
