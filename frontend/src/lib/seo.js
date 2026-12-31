export const SITE_URL = 'https://agrivisioncare.tech'
export const SITE_NAME = 'AgriVision AI'
export const DEFAULT_DESCRIPTION =
  'AI-powered tomato leaf disease detection. Upload a tomato leaf photo to identify common diseases, review symptoms and prevention, and download PDF reports.'

/**
 * Builds consistent Next.js Metadata with unique title, description,
 * canonical URL, Open Graph tags, and Twitter Card metadata.
 */
export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  type = 'website',
  noIndex = false,
  absoluteTitle = false,
} = {}) {
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`

  const resolvedTitle = title
    ? absoluteTitle
      ? { absolute: title }
      : title
    : { default: `${SITE_NAME} - Tomato Leaf Disease Detection`, template: `%s | ${SITE_NAME}` }

  const ogTitle = title
    ? absoluteTitle
      ? title
      : `${title} | ${SITE_NAME}`
    : `${SITE_NAME} - Tomato Leaf Disease Detection`

  return {
    title: resolvedTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: canonicalUrl,
      title: ogTitle,
      description,
      siteName: SITE_NAME,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} - Tomato Leaf Disease Detection`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  }
}

export function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
