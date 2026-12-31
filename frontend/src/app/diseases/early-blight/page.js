import DiseasePageView from '@/components/diseases/DiseasePageView'
import { getDiseaseBySlug } from '@/lib/diseases'
import { buildMetadata } from '@/lib/seo'

const disease = getDiseaseBySlug('early-blight')

export const metadata = buildMetadata({
  title: disease.metaTitle,
  description: disease.metaDescription,
  path: `/diseases/${disease.slug}`,
  type: 'article',
})

export default function EarlyBlightPage() {
  return <DiseasePageView disease={disease} />
}
