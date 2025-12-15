import { CatalogContent } from "@/components/catalog-content"
import { WatchHeader } from "@/components/watch-header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Watch Collection - Browse 100+ Luxury Timepieces | Chronos",
  description:
    "Browse our curated collection of 100+ luxury watches from 10 premium brands including Rolex, Patek Philippe, Omega, Audemars Piguet, and more. Filter by brand and price.",
  openGraph: {
    title: "Watch Collection - Chronos Luxury Timepieces",
    description: "Browse 100+ luxury watches from the world's finest brands",
    type: "website",
  },
}

export default function CatalogPage() {
  return (
    <>
      <WatchHeader showAuth={true} />
      <main className="min-h-screen">
        <CatalogContent />
      </main>
    </>
  )
}
