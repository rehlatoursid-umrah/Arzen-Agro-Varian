"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#process", label: "Our Process" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background border-b border-border shadow-sm lg:bg-background/95 lg:backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 relative z-50 transition-opacity duration-200",
              isOpen ? "opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto" : "opacity-100",
            )}
          >
            <Coffee className="h-6 w-6 sm:h-7 sm:w-7 text-accent" />
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl lg:text-2xl font-bold text-primary tracking-tight leading-none">
                Arzen
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground leading-none">Agro Varian</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm" className="bg-transparent" asChild>
              <Link href="#contact">Get Samples</Link>
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>

          <button
            className={cn(
              "lg:hidden relative z-50 p-2 -mr-2 transition-colors duration-200",
              isOpen ? "text-foreground" : "",
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div
          className={cn(
            "lg:hidden fixed inset-0 z-40 bg-background transition-transform duration-300 ease-in-out",
            isOpen ? "translate-y-0" : "-translate-y-full",
          )}
        >
          <div className="flex items-center justify-between h-16 px-4 border-b border-border/30">
            <div className="flex items-center gap-2">
              <Coffee className="h-6 w-6 text-accent" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-primary tracking-tight leading-none">Arzen</span>
                <span className="text-[10px] text-muted-foreground leading-none">Agro Varian</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col h-[calc(100%-4rem)] pt-6 pb-8 px-6 overflow-y-auto">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-2xl font-medium text-foreground py-4 hover:text-primary transition-all border-b border-border/50",
                    isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4",
                  )}
                  style={{
                    transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
                    transitionDuration: "300ms",
                  }}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div
              className={cn(
                "mt-auto flex flex-col gap-3 pt-8 transition-all duration-300",
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
              )}
              style={{ transitionDelay: isOpen ? "300ms" : "0ms" }}
            >
              <Button variant="outline" size="lg" className="w-full bg-transparent" asChild>
                <Link href="#contact" onClick={handleLinkClick}>
                  Get Free Samples
                </Link>
              </Button>
              <Button size="lg" className="w-full bg-primary" asChild>
                <Link href="#contact" onClick={handleLinkClick}>
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
