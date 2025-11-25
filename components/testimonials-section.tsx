"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Marcus Brennan",
    role: "Head Roaster",
    company: "Nordic Roasters Co.",
    country: "Norway",
    rating: 5,
    text: "Working with Arzen has transformed our Indonesian coffee program. The consistency and quality of their Sumatra and Sulawesi lots are exceptional. Their team's responsiveness and transparency make them a true partner, not just a supplier.",
    image: "/professional-man-portrait-nordic.jpg",
  },
  {
    id: 2,
    name: "Yuki Tanaka",
    role: "Procurement Manager",
    company: "Tokyo Coffee Imports",
    country: "Japan",
    rating: 5,
    text: "The cupping notes always match what we receive. Arzen's attention to detail in processing and packaging ensures the beans arrive in perfect condition. Their Gayo Aceh has become one of our best-selling origins.",
    image: "/professional-asian-woman.png",
  },
  {
    id: 3,
    name: "Elena Rousseau",
    role: "Founder",
    company: "Café Artisanal Paris",
    country: "France",
    rating: 5,
    text: "We've been sourcing from Indonesia for years, but Arzen has set a new standard. Their direct relationships with farmers translate to better quality and more sustainable practices. Highly recommended for specialty roasters.",
    image: "/professional-woman-portrait-european.jpg",
  },
  {
    id: 4,
    name: "David Chen",
    role: "Operations Director",
    company: "Pacific Roast Trading",
    country: "USA",
    rating: 5,
    text: "From sample requests to container shipments, Arzen delivers excellence. Their documentation is always perfect, and the beans consistently score 84+ on our cupping table. A reliable partner for any serious roaster.",
    image: "/professional-man-portrait-american.jpg",
  },
]

const clientLogos = [
  "Nordic Roasters",
  "Tokyo Coffee",
  "Café Artisanal",
  "Pacific Roast",
  "Berlin Beans",
  "Melbourne Coffee Co.",
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-widest">Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Trusted by Roasters Worldwide
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Don&apos;t just take our word for it. Here&apos;s what our partners around the world have to say about
            working with Arzen Agro Varian.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-primary-foreground/5 rounded-2xl p-8 lg:p-12 border border-primary-foreground/10">
            {/* Quote Icon */}
            <Quote className="absolute top-8 left-8 h-12 w-12 text-accent/30" />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-xl lg:text-2xl font-medium leading-relaxed mb-8">
                &ldquo;{currentTestimonial.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-primary-foreground/10">
                  <img
                    src={currentTestimonial.image || "/placeholder.svg"}
                    alt={currentTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-lg">{currentTestimonial.name}</div>
                  <div className="text-primary-foreground/70 text-sm">
                    {currentTestimonial.role}, {currentTestimonial.company}
                  </div>
                  <div className="text-accent text-sm">{currentTestimonial.country}</div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="absolute bottom-8 right-8 flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevTestimonial}
                className="h-10 w-10 rounded-full border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextTestimonial}
                className="h-10 w-10 rounded-full border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-accent" : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Client Logos / Trust Badges */}
        <div className="mt-20">
          <p className="text-center text-primary-foreground/50 text-sm uppercase tracking-widest mb-8">
            Trusted by roasters in 20+ countries
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {clientLogos.map((logo) => (
              <div key={logo} className="text-primary-foreground/40 font-serif text-lg lg:text-xl font-semibold">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
