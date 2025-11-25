"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, MapPin, Star, Filter } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Product = {
  id: string
  name: string
  origin: string
  region: string
  grade: string
  process: string
  altitude: string
  cuppingScore: number
  cuppingNotes: string[]
  availability: "In Stock" | "Limited" | "Pre-Order"
  minOrder: string
  image: string
  description: string
}

const products: Product[] = [
  {
    id: "sumatra-mandheling",
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    region: "North Sumatra",
    grade: "Grade 1",
    process: "Wet-Hulled (Giling Basah)",
    altitude: "1,200 - 1,500 masl",
    cuppingScore: 84,
    cuppingNotes: ["Earthy", "Full Body", "Herbal", "Low Acidity", "Dark Chocolate"],
    availability: "In Stock",
    minOrder: "1 MT",
    image: "/sumatra-mandheling-green-coffee-beans.jpg",
    description:
      "A classic Indonesian profile with heavy body, earthy complexity, and notes of dark chocolate. Perfect for espresso blends and dark roasts.",
  },
  {
    id: "java-preanger",
    name: "Java Preanger",
    origin: "Indonesia",
    region: "West Java",
    grade: "Specialty",
    process: "Fully Washed",
    altitude: "1,400 - 1,700 masl",
    cuppingScore: 86,
    cuppingNotes: ["Clean", "Bright", "Citrus", "Floral", "Sweet Finish"],
    availability: "In Stock",
    minOrder: "500 kg",
    image: "/java-preanger-green-coffee-beans-specialty.jpg",
    description:
      "Elegant and refined, Java Preanger offers a clean cup with bright acidity, citrus notes, and a lingering sweet finish.",
  },
  {
    id: "sulawesi-toraja",
    name: "Sulawesi Toraja",
    origin: "Indonesia",
    region: "South Sulawesi",
    grade: "Grade 1",
    process: "Wet-Hulled",
    altitude: "1,400 - 1,800 masl",
    cuppingScore: 85,
    cuppingNotes: ["Spicy", "Nutty", "Brown Sugar", "Medium Body", "Complex"],
    availability: "Limited",
    minOrder: "500 kg",
    image: "/sulawesi-toraja-green-coffee-beans.jpg",
    description:
      "From the highlands of Toraja, this coffee delivers a complex cup with warm spices, nuts, and a brown sugar sweetness.",
  },
  {
    id: "gayo-aceh",
    name: "Gayo Aceh",
    origin: "Indonesia",
    region: "Aceh",
    grade: "Specialty",
    process: "Honey Process",
    altitude: "1,200 - 1,600 masl",
    cuppingScore: 87,
    cuppingNotes: ["Fruity", "Winey", "Tropical", "Syrupy Body", "Long Aftertaste"],
    availability: "In Stock",
    minOrder: "1 MT",
    image: "/gayo-aceh-green-coffee-beans-honey-process.jpg",
    description:
      "Our honey-processed Gayo showcases tropical fruit notes, wine-like complexity, and a syrupy body that lingers.",
  },
  {
    id: "bali-kintamani",
    name: "Bali Kintamani",
    origin: "Indonesia",
    region: "Bali",
    grade: "Specialty",
    process: "Fully Washed",
    altitude: "1,200 - 1,500 masl",
    cuppingScore: 86,
    cuppingNotes: ["Citrus", "Lemon", "Clean", "Medium Body", "Sweet"],
    availability: "Pre-Order",
    minOrder: "500 kg",
    image: "/bali-kintamani-green-coffee-beans.jpg",
    description:
      "Grown in volcanic soil, Bali Kintamani offers bright citrus notes with a clean, sweet profile perfect for light roasts.",
  },
  {
    id: "flores-bajawa",
    name: "Flores Bajawa",
    origin: "Indonesia",
    region: "East Nusa Tenggara",
    grade: "Grade 1",
    process: "Natural",
    altitude: "1,300 - 1,600 masl",
    cuppingScore: 85,
    cuppingNotes: ["Berry", "Tobacco", "Chocolate", "Full Body", "Smoky"],
    availability: "In Stock",
    minOrder: "500 kg",
    image: "/flores-bajawa-green-coffee-beans-natural-process.jpg",
    description:
      "Natural processed Flores delivers an intense, fruity cup with berry notes, tobacco undertones, and a full, smoky body.",
  },
]

const regions = ["All Regions", "North Sumatra", "West Java", "South Sulawesi", "Aceh", "Bali", "East Nusa Tenggara"]
const grades = ["All Grades", "Specialty", "Grade 1"]

export function ProductsSection() {
  const [selectedRegion, setSelectedRegion] = useState("All Regions")
  const [selectedGrade, setSelectedGrade] = useState("All Grades")
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = products.filter((product) => {
    const regionMatch = selectedRegion === "All Regions" || product.region === selectedRegion
    const gradeMatch = selectedGrade === "All Grades" || product.grade === selectedGrade
    return regionMatch && gradeMatch
  })

  const activeFiltersCount = (selectedRegion !== "All Regions" ? 1 : 0) + (selectedGrade !== "All Grades" ? 1 : 0)

  return (
    <section id="products" className="py-16 sm:py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs sm:text-sm font-medium text-secondary uppercase tracking-widest">Our Products</span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 text-balance">
            Premium Indonesian Origins
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
            Explore our curated selection of specialty green coffee beans from Indonesia&apos;s most renowned growing
            regions.
          </p>
        </div>

        <div className="mb-8 sm:mb-12">
          {/* Mobile Filter Toggle */}
          <div className="sm:hidden mb-4">
            <Button
              variant="outline"
              className="w-full justify-between bg-background"
              onClick={() => setShowFilters(!showFilters)}
            >
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFiltersCount}
                  </Badge>
                )}
              </div>
              <span className="text-muted-foreground text-xs">{showFilters ? "Hide" : "Show"}</span>
            </Button>
          </div>

          {/* Filters - Collapsible on mobile */}
          <div className={`${showFilters ? "block" : "hidden"} sm:block`}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-center gap-3 sm:gap-4 p-4 sm:p-0 bg-background sm:bg-transparent rounded-lg sm:rounded-none">
              <div className="flex items-center gap-2 mb-2 sm:mb-0">
                <Filter className="h-4 w-4 text-muted-foreground hidden sm:block" />
                <span className="text-sm text-muted-foreground">Filter by:</span>
              </div>

              {/* Region Filter */}
              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-full transition-colors ${
                      selectedRegion === region
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>

              {/* Grade Filter */}
              <div className="flex flex-wrap gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 sm:border-l border-border sm:pl-4">
                {grades.map((grade) => (
                  <button
                    key={grade}
                    onClick={() => setSelectedGrade(grade)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm rounded-full transition-colors ${
                      selectedGrade === grade
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products match your current filters.</p>
            <Button
              variant="link"
              className="mt-2"
              onClick={() => {
                setSelectedRegion("All Regions")
                setSelectedGrade("All Grades")
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Dialog>
      <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Availability Badge */}
          <Badge
            className={`absolute top-3 right-3 sm:top-4 sm:right-4 text-xs ${
              product.availability === "In Stock"
                ? "bg-secondary text-secondary-foreground"
                : product.availability === "Limited"
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            {product.availability}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {/* Region */}
          <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-2">
            <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>
              {product.region}, {product.origin}
            </span>
          </div>

          {/* Name & Grade */}
          <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-2">{product.name}</h3>
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Badge variant="outline" className="text-[10px] sm:text-xs">
              {product.grade}
            </Badge>
            <Badge variant="outline" className="text-[10px] sm:text-xs hidden sm:inline-flex">
              {product.process}
            </Badge>
          </div>

          {/* Cupping Score */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <Star className="h-4 w-4 text-accent fill-accent" />
            <span className="font-semibold text-foreground">{product.cuppingScore}</span>
            <span className="text-xs sm:text-sm text-muted-foreground">SCA Score</span>
          </div>

          {/* Cupping Notes */}
          <div className="flex flex-wrap gap-1 mb-4 sm:mb-6">
            {product.cuppingNotes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs bg-muted text-muted-foreground rounded"
              >
                {note}
              </span>
            ))}
            {product.cuppingNotes.length > 3 && (
              <span className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs bg-muted text-muted-foreground rounded">
                +{product.cuppingNotes.length - 3}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 sm:gap-3">
            <DialogTrigger asChild>
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-sm h-9 sm:h-10">
                View Details
              </Button>
            </DialogTrigger>
            <Button variant="outline" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 bg-transparent">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto mx-4 sm:mx-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl sm:text-2xl pr-8">{product.name}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {product.region}, {product.origin}
          </DialogDescription>
        </DialogHeader>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-4">
          {/* Image */}
          <div className="aspect-video sm:aspect-square rounded-lg overflow-hidden">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-muted-foreground">{product.description}</p>

            <div className="space-y-2 sm:space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Grade</span>
                <span className="font-medium">{product.grade}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Process</span>
                <span className="font-medium text-right">{product.process}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Altitude</span>
                <span className="font-medium">{product.altitude}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">SCA Score</span>
                <span className="font-medium flex items-center gap-1">
                  <Star className="h-4 w-4 text-accent fill-accent" />
                  {product.cuppingScore}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Min. Order</span>
                <span className="font-medium">{product.minOrder}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Availability</span>
                <Badge
                  className={
                    product.availability === "In Stock"
                      ? "bg-secondary text-secondary-foreground"
                      : product.availability === "Limited"
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                  }
                >
                  {product.availability}
                </Badge>
              </div>
            </div>

            {/* Cupping Notes */}
            <div>
              <h4 className="font-medium mb-2 text-sm sm:text-base">Cupping Notes</h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {product.cuppingNotes.map((note) => (
                  <span
                    key={note}
                    className="px-2 sm:px-3 py-1 text-xs sm:text-sm bg-muted text-muted-foreground rounded-full"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 sm:pt-4">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">Request Quote</Button>
              <Button variant="outline" className="flex items-center justify-center gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                <span>Spec Sheet</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
