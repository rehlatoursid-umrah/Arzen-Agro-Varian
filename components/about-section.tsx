import { Award, Leaf, Handshake, Clock } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "Every bean is hand-selected and cupped to meet specialty grade standards.",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description: "Committed to environmentally responsible farming and fair trade practices.",
  },
  {
    icon: Handshake,
    title: "Reliable Partner",
    description: "Consistent supply chain and dedicated support for your business needs.",
  },
  {
    icon: Clock,
    title: "15+ Years Experience",
    description: "Deep expertise in Indonesian coffee origins and international export.",
  },
]

const certifications = ["Specialty Coffee Association", "Organic Certified", "Fair Trade", "ISO 22000"]

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-xl overflow-hidden shadow-xl">
              <img
                src="/coffee-farmer-in-indonesian-plantation-inspecting-.jpg"
                alt="Coffee farmer inspecting coffee cherries at origin"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 right-4 sm:-bottom-6 sm:-right-4 lg:-right-8 bg-card p-4 sm:p-6 rounded-xl shadow-2xl border border-border">
              <div className="text-center">
                <span className="block font-serif text-3xl sm:text-4xl font-bold text-secondary">500+</span>
                <span className="text-xs sm:text-sm text-muted-foreground">Tons Exported Annually</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <span className="text-xs sm:text-sm font-medium text-secondary uppercase tracking-widest">About Us</span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 text-balance">
              Bridging Indonesian Origins to Global Roasters
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              Arzen Agro Varian is a leading exporter of premium specialty green coffee beans from Indonesia. We work
              directly with smallholder farmers across Sumatra, Java, Sulawesi, and other renowned origins to bring you
              the finest beans with complete traceability and consistent quality.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8 sm:mb-10">
              Our commitment goes beyond commerce. We invest in farmer education, sustainable practices, and community
              development to ensure every cup tells a story of quality, care, and positive impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex gap-3 sm:gap-4 p-3 sm:p-0 rounded-lg bg-muted/30 sm:bg-transparent"
                >
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <value.icon className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm sm:text-base mb-0.5 sm:mb-1">{value.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-medium bg-muted text-muted-foreground rounded-full border border-border"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
