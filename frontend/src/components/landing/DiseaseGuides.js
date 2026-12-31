import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { TOMATO_DISEASES } from '@/lib/diseases'

const severityTone = {
  High: 'danger',
  Medium: 'accent',
  Low: 'success',
}

export default function DiseaseGuides() {
  return (
    <section
      id="disease-guides"
      className="py-20 lg:py-28 bg-surface-canvas border-y border-border-subtle"
    >
      <Container>
        <SectionHeading
          eyebrow="Disease guides"
          title="Common tomato leaf diseases"
          subtitle="Learn the symptoms, causes, and prevention steps for major tomato leaf diseases before scanning your crop."
        />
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
                      <BookOpen className="w-3.5 h-3.5 text-primary-400" />
                      {disease.pathogenType}
                    </span>
                    <Badge tone={severityTone[disease.severity] || 'neutral'}>
                      {disease.severity} severity
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-primary-400 transition-colors">
                    {disease.fullName}
                  </h3>
                  <p className="text-xs italic text-text-secondary mt-1 mb-3">
                    {disease.scientificName}
                  </p>
                  <p className="text-text-secondary leading-relaxed text-sm">
                    {disease.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-400">
                  Read {disease.name} guide
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/diseases"
            className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-surface-card text-text-primary border border-border-subtle hover:border-primary-400/50 hover:text-primary-400 px-6 py-3 text-sm"
          >
            View all tomato disease guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
