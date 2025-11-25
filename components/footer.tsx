"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Coffee, ArrowRight, CheckCircle } from "lucide-react"

const footerLinks = {
  products: [
    { label: "Sumatra Mandheling", href: "#products" },
    { label: "Java Preanger", href: "#products" },
    { label: "Sulawesi Toraja", href: "#products" },
    { label: "Gayo Aceh", href: "#products" },
    { label: "All Products", href: "#products" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Process", href: "#process" },
    { label: "Sustainability", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  resources: [
    { label: "Download Catalog", href: "#" },
    { label: "Cupping Guide", href: "#" },
    { label: "Shipping Info", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Blog", href: "#" },
  ],
}

const certifications = ["SCA Member", "Organic Certified", "Fair Trade", "ISO 22000"]

export function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3">Stay Updated</h3>
              <p className="text-sm sm:text-base text-primary-foreground/70">
                Subscribe to our newsletter for harvest updates, new arrivals, and industry insights.
              </p>
            </div>
            <div>
              {isSubscribed ? (
                <div className="flex items-center gap-3 text-accent bg-accent/10 p-4 rounded-lg">
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Thank you for subscribing!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-11 sm:h-12 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                  />
                  <Button
                    type="submit"
                    className="h-11 sm:h-12 bg-accent text-accent-foreground hover:bg-accent/90 px-6"
                  >
                    Subscribe
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 sm:mb-6">
              <Coffee className="h-7 w-7 sm:h-8 sm:w-8 text-accent" />
              <div>
                <span className="font-serif text-lg sm:text-xl font-bold">Arzen</span>
                <span className="block text-[10px] sm:text-xs text-primary-foreground/60">Agro Varian</span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-primary-foreground/60 mb-4 sm:mb-6 max-w-xs">
              Premium Indonesian green coffee beans for roasters worldwide. Quality, sustainability, reliability.
            </p>
            {/* Certifications */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-primary-foreground/10 text-primary-foreground/70 rounded-full"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Products</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Company</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">Resources</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-primary-foreground/50 text-center sm:text-left">
              © {new Date().getFullYear()} Arzen Agro Varian. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6">
              <Link
                href="#"
                className="text-xs sm:text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-xs sm:text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
