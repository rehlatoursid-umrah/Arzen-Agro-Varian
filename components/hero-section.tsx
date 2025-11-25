import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Coffee, Globe, Shield, ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/premium-green-coffee-beans-close-up-with-warm-ligh.jpg"
          alt="Premium green coffee beans"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-20 pb-20 sm:pb-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-accent/20 text-accent border border-accent/30 mb-4 sm:mb-6 lg:mb-8">
            <Coffee className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="text-xs sm:text-sm font-medium">Premium Specialty Grade Coffee</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-4 sm:mb-6 text-balance">
            Premium Green Coffee Beans, <span className="text-accent">Trusted Worldwide</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-primary-foreground/85 mb-6 sm:mb-8 lg:mb-10 max-w-2xl leading-relaxed">
            Direct from Indonesia&apos;s finest origins to roasters across the globe. Experience exceptional quality,
            sustainable sourcing, and a reliable partnership with Arzen Agro Varian.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-12 lg:mb-16">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 sm:h-11 text-base sm:text-sm w-full sm:w-auto px-6"
              asChild
            >
              <Link href="#products">
                View Products
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent h-12 sm:h-11 text-base sm:text-sm w-full sm:w-auto px-6"
              asChild
            >
              <Link href="#contact">Get Free Samples</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-8 text-primary-foreground/80">
            <div className="flex items-center gap-2 sm:gap-3 bg-primary-foreground/5 sm:bg-transparent rounded-lg p-3 sm:p-0">
              <Globe className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="text-sm">Exported to 20+ Countries</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 bg-primary-foreground/5 sm:bg-transparent rounded-lg p-3 sm:p-0">
              <Shield className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="text-sm">Specialty Grade Certified</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 bg-primary-foreground/5 sm:bg-transparent rounded-lg p-3 sm:p-0">
              <Coffee className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="text-sm">Direct from Origin</span>
            </div>
          </div>
        </div>
      </div>

      <Link
        href="#about"
        className="hidden sm:flex absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 group cursor-pointer"
        aria-label="Scroll to about section"
      >
        <div className="flex flex-col items-center gap-2 text-primary-foreground/70 group-hover:text-primary-foreground transition-colors">
          <span className="text-[10px] md:text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
          <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-primary-foreground/40 group-hover:border-primary-foreground/60 rounded-full flex justify-center transition-colors">
            <div className="w-1 h-2 md:w-1.5 md:h-3 bg-primary-foreground/70 rounded-full mt-1.5 md:mt-2 animate-bounce" />
          </div>
          <ChevronDown className="h-4 w-4 md:h-5 md:w-5 animate-bounce opacity-60" />
        </div>
      </Link>
    </section>
  )
}
