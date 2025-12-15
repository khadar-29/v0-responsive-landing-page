import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Cormorant_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Chronos - Luxury Timepieces | Premium Watch Collection",
  description:
    "Discover the world's finest luxury watches from premium brands including Rolex, Patek Philippe, Omega, and more. Expert curation, authenticity guaranteed, white-glove service.",
  keywords: [
    "luxury watches",
    "premium timepieces",
    "Rolex",
    "Patek Philippe",
    "Omega",
    "watch collection",
    "Swiss watches",
    "luxury watch store",
  ],
  authors: [{ name: "Chronos" }],
  creator: "Chronos Luxury Timepieces",
  publisher: "Chronos",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chronos.luxury",
    title: "Chronos - Luxury Timepieces | Premium Watch Collection",
    description:
      "Discover the world's finest luxury watches from premium brands. Expert curation, authenticity guaranteed.",
    siteName: "Chronos",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chronos - Luxury Timepieces",
    description: "Discover the world's finest luxury watches from premium brands",
    creator: "@chronosluxury",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${cormorant.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
