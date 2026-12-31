import Link from 'next/link'
import { ChevronRight, Leaf } from 'lucide-react'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import HeroActions from '@/components/landing/HeroActions'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_70%_-10%,rgba(52,166,95,0.18),transparent)]"
      />
      <Container className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 text-center">
        <div>
          <Badge tone="green" dot>
            Tomato Leaf Disease Detection
          </Badge>
          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.05] text-balance">
            Detect tomato leaf diseases{' '}
            <span className="text-primary-400">before they spread</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-text-secondary leading-relaxed">
            AgriVision AI analyzes tomato leaf photos to identify common fungal,
            bacterial, and viral diseases such as early blight, late blight,
            leaf mold, and yellow leaf curl virus—complete with reference
            guidance and downloadable PDF reports.
          </p>
          <HeroActions />
        </div>

        <div className="mt-16 mx-auto max-w-3xl">
          <Card padded={false} className="overflow-hidden shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border-subtle bg-surface-card">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-status-dangerText/60" />
                <span className="w-3 h-3 rounded-full bg-accent/70" />
                <span className="w-3 h-3 rounded-full bg-primary-400/70" />
              </div>
              <span className="text-xs text-text-secondary">
                Example scan preview
              </span>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              <div className="bg-surface-base rounded-xl p-4 flex flex-col justify-center">
                <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-primary-400/25 to-primary-600/25 flex items-center justify-center">
                  <Leaf
                    className="w-16 h-16 text-primary-400"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center gap-4">
                <div>
                  <p className="text-text-secondary text-sm mb-1">
                    Sample output
                  </p>
                  <p className="text-2xl font-bold text-text-primary">
                    Early Blight
                  </p>
                  <p className="text-sm text-text-secondary mt-1">
                    Alternaria solani — foliar fungal disease
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Each scan returns the predicted tomato leaf class, model
                    confidence score, affected region preview, and a PDF report
                    saved to your history.
                  </p>
                  <Badge tone="neutral">Illustrative interface preview</Badge>
                </div>
                <Link
                  href="/scan"
                  className="inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 bg-surface-base text-text-primary border border-border-subtle hover:border-primary-400/50 hover:text-primary-400 px-3.5 py-2 text-sm w-fit"
                >
                  Open tomato leaf detector <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  )
}
