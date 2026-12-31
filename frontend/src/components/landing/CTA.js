import Container from '@/components/ui/Container'
import CtaActions from '@/components/landing/CtaActions'

export default function CTA() {
  return (
    <section className="pb-20 lg:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary text-white p-10 lg:p-16 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(30rem_20rem_at_50%_-20%,rgba(162,244,200,0.25),transparent)]"
          />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Ready to scan your tomato leaves?
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-white/80 text-lg">
              Create a free account to analyze leaf photos, track scan history,
              and download PDF reports.
            </p>
            <CtaActions />
          </div>
        </div>
      </Container>
    </section>
  )
}
