import {
  ScanSearch,
  FlaskConical,
  FileText,
  BarChart3,
  ShieldCheck,
  Sprout,
} from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Card from '@/components/ui/Card'

const features = [
  {
    icon: ScanSearch,
    title: 'AI Tomato Leaf Detection',
    desc: 'Upload a clear photo of a tomato leaf and our EfficientNet-based classifier identifies common diseases with a confidence score.',
  },
  {
    icon: FlaskConical,
    title: 'Reference Management Guidance',
    desc: 'Review disease summaries, fertilizer schedules, and reference notes alongside each diagnosis before consulting a local specialist.',
  },
  {
    icon: FileText,
    title: 'PDF Diagnosis Reports',
    desc: 'Download shareable PDF reports of single or batch leaf scans for your farm records and agricultural advisors.',
  },
  {
    icon: BarChart3,
    title: 'Farm Scan Analytics',
    desc: 'Track tomato crop health trends over time through a personal dashboard and searchable scan history.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Based Access',
    desc: 'Built for farmers, agricultural experts, and administrators with authenticated account access.',
  },
  {
    icon: Sprout,
    title: 'Digital Crop Records',
    desc: 'Keep your tomato leaf scans organized by date and diagnosis for better seasonal planning.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to monitor tomato leaf health"
          subtitle="A practical toolkit that turns a clear leaf photo into organized diagnosis records and guidance."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <Card key={f.title} hover className="h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-400/15 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {f.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">{f.desc}</p>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
