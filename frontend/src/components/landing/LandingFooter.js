import Link from 'next/link'
import Container from '@/components/ui/Container'
import ThemeToggle from '@/components/ui/ThemeToggle'
import Badge from '@/components/ui/Badge'

const mainLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'Disease Guides', href: '/diseases' },
  { label: 'Fertilizer Advisor', href: '/fertilizer-advisor' },
  { label: 'Farming Tips', href: '/tips' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const diseaseLinks = [
  { label: 'Early Blight', href: '/diseases/early-blight' },
  { label: 'Late Blight', href: '/diseases/late-blight' },
  { label: 'Leaf Mold', href: '/diseases/leaf-mold' },
  { label: 'Yellow Leaf Curl Virus', href: '/diseases/yellow-leaf-curl-virus' },
]

export default function LandingFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border-subtle py-10">
      <Container className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <p className="text-text-secondary text-sm">
            © {year} AgriVision AI. Built for smarter tomato farming.
          </p>
          <p className="text-text-secondary text-sm">
            Made By Shrinivas Munjale , Kishor Patil , Rajshri Rautray , Samiksha Raybole.
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2"
          >
            {mainLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-text-secondary hover:text-primary-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <nav
            aria-label="Tomato disease guides"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2"
          >
            {diseaseLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-text-secondary hover:text-primary-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 text-text-secondary">
          <ThemeToggle />
          <Badge tone="neutral">Beta</Badge>
        </div>
      </Container>
    </footer>
  )
}
