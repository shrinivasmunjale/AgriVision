import Link from 'next/link'
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  Sprout,
  Stethoscope,
} from 'lucide-react'
import Navbar from '@/components/ui/Navbar'
import LandingFooter from '@/components/landing/LandingFooter'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import {
  DISEASE_GUIDE_UPDATED,
  getRelatedDiseases,
} from '@/lib/diseases'
import { SITE_NAME, SITE_URL, safeJsonLd } from '@/lib/seo'

const severityTone = {
  High: 'danger',
  Medium: 'accent',
  Low: 'success',
}

export default function DiseasePageView({ disease }) {
  const related = getRelatedDiseases(disease.slug)
  const pageUrl = `${SITE_URL}/diseases/${disease.slug}`

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: disease.metaTitle,
    description: disease.metaDescription,
    url: pageUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    datePublished: DISEASE_GUIDE_UPDATED,
    dateModified: DISEASE_GUIDE_UPDATED,
    inLanguage: 'en',
    about: {
      '@type': 'Thing',
      name: disease.fullName,
      alternateName: disease.scientificName,
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    image: `${SITE_URL}/opengraph-image`,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tomato Diseases',
        item: `${SITE_URL}/diseases`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: disease.name,
        item: pageUrl,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-surface-base">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <Navbar />
      <main>
        <article className="py-12 lg:py-20">
          <Container className="max-w-4xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-sm text-text-secondary mb-8"
            >
              <Link href="/" className="hover:text-primary-400 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <Link
                href="/diseases"
                className="hover:text-primary-400 transition-colors"
              >
                Diseases
              </Link>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span className="text-text-primary font-medium">
                {disease.name}
              </span>
            </nav>

            {/* Header */}
            <header className="mb-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <Badge tone="green">{disease.pathogenType}</Badge>
                <Badge tone={severityTone[disease.severity] || 'neutral'}>
                  {disease.severity} severity
                </Badge>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight">
                {disease.fullName}
              </h1>
              <p className="mt-2 text-base italic text-text-secondary">
                {disease.scientificName}
              </p>
              <p className="mt-5 text-lg text-text-secondary leading-relaxed">
                {disease.overview}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/scan"
                  className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-primary-400 text-white hover:bg-primary-500 shadow-lg shadow-primary-400/20 px-6 py-3.5 text-base"
                >
                  <Camera className="w-5 h-5" aria-hidden="true" />
                  Scan a Tomato Leaf
                </Link>
                <Link
                  href="/diseases"
                  className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-surface-card text-text-primary border border-border-subtle hover:border-primary-400/50 hover:text-primary-400 px-6 py-3.5 text-base"
                >
                  All Disease Guides
                </Link>
              </div>
            </header>

            <div className="space-y-8">
              {/* Symptoms */}
              <section aria-labelledby="symptoms-heading">
                <Card>
                  <div className="flex items-center gap-2.5 mb-4">
                    <Stethoscope
                      className="w-5 h-5 text-primary-400"
                      aria-hidden="true"
                    />
                    <h2
                      id="symptoms-heading"
                      className="text-2xl font-bold text-text-primary"
                    >
                      Symptoms
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {disease.symptoms.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </section>

              {/* Causes */}
              <section aria-labelledby="causes-heading">
                <Card>
                  <div className="flex items-center gap-2.5 mb-4">
                    <Sprout
                      className="w-5 h-5 text-accent"
                      aria-hidden="true"
                    />
                    <h2
                      id="causes-heading"
                      className="text-2xl font-bold text-text-primary"
                    >
                      Causes &amp; Favorable Conditions
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {disease.causes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-text-secondary leading-relaxed"
                      >
                        <span
                          className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </section>

              {/* Prevention */}
              <section aria-labelledby="prevention-heading">
                <Card>
                  <div className="flex items-center gap-2.5 mb-4">
                    <ShieldCheck
                      className="w-5 h-5 text-primary-400"
                      aria-hidden="true"
                    />
                    <h2
                      id="prevention-heading"
                      className="text-2xl font-bold text-text-primary"
                    >
                      Prevention
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {disease.prevention.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </section>

              {/* Treatment */}
              <section aria-labelledby="treatment-heading">
                <Card className="border-accent/50">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <AlertTriangle
                        className="w-5 h-5 text-accent"
                        aria-hidden="true"
                      />
                      <h2
                        id="treatment-heading"
                        className="text-2xl font-bold text-text-primary"
                      >
                        Treatment &amp; Management
                      </h2>
                    </div>
                    <Badge tone="warning">{disease.treatmentStatus}</Badge>
                  </div>
                  <p className="mb-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-text-primary leading-relaxed">
                    {disease.treatmentNote}
                  </p>
                  <ul className="space-y-3">
                    {disease.treatment.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-text-secondary leading-relaxed"
                      >
                        <span
                          className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </section>

              {/* FAQs */}
              <section aria-labelledby="faq-heading">
                <div className="flex items-center gap-2.5 mb-4">
                  <HelpCircle
                    className="w-5 h-5 text-primary-400"
                    aria-hidden="true"
                  />
                  <h2
                    id="faq-heading"
                    className="text-2xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-3">
                  {disease.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="group bg-surface-card rounded-2xl border border-border-subtle px-5 py-4"
                    >
                      <summary className="cursor-pointer list-none font-semibold text-text-primary flex items-center justify-between gap-4">
                        <span>{faq.q}</span>
                        <span
                          aria-hidden="true"
                          className="text-primary-400 text-xl leading-none transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-text-secondary leading-relaxed">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

              {/* Detector CTA */}
              <section className="rounded-3xl bg-primary text-white p-8 sm:p-10 text-center">
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Not sure if your plant has {disease.name.toLowerCase()}?
                </h2>
                <p className="mt-3 text-white/80 max-w-xl mx-auto leading-relaxed">
                  Upload a clear photo of a tomato leaf in the AgriVision AI
                  detector to screen for common diseases and save a PDF report.
                </p>
                <div className="mt-6">
                  <Link
                    href="/scan"
                    className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-white text-primary hover:bg-white/90 px-6 py-3 text-base"
                  >
                    Go to Tomato Leaf Detector
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>

              {/* Related Disease Guides */}
              <section aria-labelledby="related-heading" className="pt-4">
                <h2
                  id="related-heading"
                  className="text-2xl font-bold text-text-primary mb-5"
                >
                  Other Tomato Leaf Disease Guides
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/diseases/${item.slug}`}
                      className="group block h-full"
                    >
                      <Card hover className="h-full flex flex-col justify-between p-5">
                        <div>
                          <p className="text-xs text-text-secondary mb-1">
                            {item.pathogenType}
                          </p>
                          <h3 className="text-lg font-bold text-text-primary group-hover:text-primary-400 transition-colors">
                            {item.name}
                          </h3>
                          <p className="mt-2 text-sm text-text-secondary line-clamp-3">
                            {item.summary}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-400">
                          Read guide
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Card>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </Container>
        </article>
      </main>
      <LandingFooter />
    </div>
  )
}
