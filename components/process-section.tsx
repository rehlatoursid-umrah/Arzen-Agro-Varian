import { Search, ClipboardCheck, Package, Truck } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Sourcing",
    description:
      "We partner directly with smallholder farmers and cooperatives across Indonesia's finest coffee-growing regions. Every relationship is built on trust and fair trade principles.",
    image: "/placeholder.svg?key=f6vlp",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Quality Check",
    description:
      "Every lot undergoes rigorous quality assessment. Our certified Q-graders cup and grade each batch to ensure it meets SCA specialty standards before selection.",
    image: "/placeholder.svg?key=dg7cr",
  },
  {
    number: "03",
    icon: Package,
    title: "Processing & Packaging",
    description:
      "Selected beans are carefully processed, sorted, and packed in GrainPro bags within jute sacks to preserve freshness and quality during transit.",
    image: "/placeholder.svg?key=7f46y",
  },
  {
    number: "04",
    icon: Truck,
    title: "Shipping",
    description:
      "Our efficient logistics network ensures timely delivery to ports worldwide. Full documentation, phytosanitary certificates, and real-time tracking included.",
    image: "/placeholder.svg?key=k2ug9",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-secondary uppercase tracking-widest">Our Process</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            From Farm to Your Roastery
          </h2>
          <p className="text-lg text-muted-foreground">
            Transparency is at the heart of what we do. Here&apos;s how we ensure every shipment meets the highest
            standards of quality and reliability.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connecting Line (hidden on mobile) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative z-10">
                {/* Step Card */}
                <div className="bg-card rounded-lg border border-border p-6 h-full hover:shadow-lg transition-shadow">
                  {/* Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-4xl font-bold text-border/60">{step.number}</span>
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                      <step.icon className="h-5 w-5 text-secondary" />
                    </div>
                  </div>

                  {/* Image */}
                  <div className="aspect-video rounded-lg overflow-hidden mb-6">
                    <img
                      src={step.image || "/placeholder.svg"}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
