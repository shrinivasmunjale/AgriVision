import LandingPage from '@/components/landing'
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, buildMetadata, safeJsonLd } from '@/lib/seo'

export const metadata = buildMetadata({
  title: `${SITE_NAME} - Tomato Leaf Disease Detection`,
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  path: '/',
  type: 'website',
})

const webApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: 'UtilityApplication',
  operatingSystem: 'Web',
  description: DEFAULT_DESCRIPTION,
  browserRequirements: 'Requires JavaScript and a modern web browser.',
  featureList: [
    'AI-powered tomato leaf disease classification',
    'Disease identification guides for early blight, late blight, leaf mold, and yellow leaf curl virus',
    'Downloadable PDF scan reports',
    'Tomato fertilizer schedule advisor',
    'Scan history dashboard',
  ],
  provider: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(webApplicationSchema) }}
      />
      <LandingPage />
    </>
  )
}
