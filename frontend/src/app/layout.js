import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

const verification = {}
if (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) {
  verification.google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
}
if (process.env.NEXT_PUBLIC_YANDEX_VERIFICATION) {
  verification.yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
}

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Tomato Leaf Disease Detection`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: `${SITE_NAME} - Tomato Leaf Disease Detection`,
    description: DEFAULT_DESCRIPTION,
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
    title: `${SITE_NAME} - Tomato Leaf Disease Detection`,
    description: DEFAULT_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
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
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
}

// Set the persisted theme before paint to avoid a flash of the wrong theme
const themeScript = `(function(){try{var t=localStorage.getItem('agrivision_theme')||'dark';document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Existing theme script */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />

        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4088797023374994"
          crossOrigin="anonymous"
        />
      </head>

      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
