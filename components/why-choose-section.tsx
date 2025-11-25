import { Truck, CheckCircle, DollarSign, Headphones, Globe, Leaf } from "lucide-react"

const reasons = [
  {
    icon: Globe,
    title: "Direct from Origin",
    description:
      "We source directly from Indonesian farmers, ensuring authenticity, traceability, and fair prices for producers.",
  },
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description: "Every lot is cupped by certified Q-graders and meets SCA specialty standards before shipping.",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description: "By eliminating middlemen, we offer premium beans at competitive rates for your business.",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Shipping",
    description: "Efficient logistics network ensuring timely delivery to ports worldwide with full documentation.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Dedicated account managers provide personalized service and market insights for your needs.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Committed to environmental stewardship and supporting farmer communities for lasting impact.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-secondary uppercase tracking-widest">Why Partner With Us</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Your Trusted Green Bean Partner
          </h2>
          <p className="text-lg text-muted-foreground">
            We go beyond supply. Arzen Agro Varian is your strategic partner in sourcing the finest Indonesian specialty
            coffee with reliability and transparency.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group bg-card p-8 rounded-lg border border-border hover:border-secondary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <reason.icon className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{reason.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
