import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Tomato Farming Tips',
  description:
    'Practical daily tips to keep tomato plants healthy, reduce foliar disease risk, and improve crop monitoring routines.',
  path: '/tips',
})

export default function TipsLayout({ children }) {
  return children
}
