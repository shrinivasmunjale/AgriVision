import Link from 'next/link'
import { ArrowRight, BookOpen, Camera } from 'lucide-react'
import Navbar from '@/components/ui/Navbar'
import LandingFooter from '@/components/landing/LandingFooter'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { TOMATO_DISEASES } from '@/lib/diseases'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Tomato Leaf Disease Guides',
  description:
    'Identify common tomato leaf diseases including early blight, late blight, leaf mold, and yellow leaf curl virus with symptoms, causes, prevention, and FAQs.',
  path: '/diseases',
  type: 'website',
})

const severityTone = {
  High: 'danger',
  Medium: 'accent',
  Low: 'success',
}

export default function DiseasesIndexPage() {
  return (
    <div className="min-h-screen bg-surface-base">
      <Navbar />
      <main className="py-14 lg:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-3xl mb-12">
            <Badge tone="green">Reference Library</Badge>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              Tomato Leaf Disease Guides
            </h1>
            <p className="mt-4 text-lg text-text-secondary leading-relaxed">
              Browse practical guides covering symptoms, causes, prevention
              practices, FAQs, and treatment verification notes for common
              tomato leaf diseases.
            </p>
            <div className="mt-6">
              <Link
                href="/scan"
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-primary-400 text-white hover:bg-primary-500 shadow-lg shadow-primary-400/20 px-6 py-3 text-base"
              >
                <Camera className="w-5 h-5" aria-hidden="true" />
                Open Tomato Leaf Detector
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOMATO_DISEASES.map((disease) => (
              <Link
                key={disease.slug}
                href={`/diseases/${disease.slug}`}
                className="group block h-full"
              >
                <Card hover className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
                        <BookOpen
                          className="w-3.5 h-3.5 text-primary-400"
                          aria-hidden="true"
                        />
                        {disease.pathogenType}
                      </span>
                      <Badge tone={severityTone[disease.severity] || 'neutral'}>
                        {disease.severity} severity
                      </Badge>
                    </div>
                    <h2 className="text-2xl font-bold text-text-primary group-hover:text-primary-400 transition-colors">
                      {disease.fullName}
                    </h2>
                    <p className="text-xs italic text-text-secondary mt-1 mb-3">
                      {disease.scientificName}
                    </p>
                    <p className="text-text-secondary leading-relaxed">
                      {disease.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-400">
                    Explore symptoms &amp; prevention
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </main>
      <LandingFooter />
    </div>
  )
}
