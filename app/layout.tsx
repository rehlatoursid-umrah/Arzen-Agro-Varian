import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "Arzen Agro Varian | Premium Green Coffee Beans Export",
  description:
    "Arzen Agro Varian - Your trusted partner for premium specialty green coffee beans. Direct from Indonesian origins to roasters worldwide. Quality, sustainability, reliability.",
  keywords: [
    "green coffee beans",
    "coffee export",
    "specialty coffee",
    "Indonesian coffee",
    "coffee supplier",
    "B2B coffee",
  ],
  openGraph: {
    title: "Arzen Agro Varian | Premium Green Coffee Beans Export",
    description:
      "Your trusted partner for premium specialty green coffee beans. Direct from Indonesian origins to roasters worldwide.",
    type: "website",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
