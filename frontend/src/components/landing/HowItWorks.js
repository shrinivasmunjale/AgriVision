import { Camera, ScanSearch, Leaf } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const steps = [
  {
    icon: Camera,
    title: 'Capture',
    desc: 'Take a clear, well-lit photo of the affected tomato leaf, avoiding harsh shadows or blur.',
  },
  {
    icon: ScanSearch,
    title: 'Analyze',
    desc: 'Upload single or multiple images so our model can detect the leaf region and classify disease signs.',
  },
  {
    icon: Leaf,
    title: 'Get Guidance',
    desc: 'Review the predicted disease, confidence score, reference guidance, and downloadable PDF report.',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 bg-surface-canvas border-y border-border-subtle"
    >
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From leaf photo to report in three steps"
          subtitle="No complex setup. Capture, upload, and review your scan results."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={s.title} className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-400 text-white flex items-center justify-center relative">
                  <Icon className="w-8 h-8" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-text-primary">
                  {s.title}
                </h3>
                <p className="mt-2 text-text-secondary leading-relaxed">
                  {s.desc}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
