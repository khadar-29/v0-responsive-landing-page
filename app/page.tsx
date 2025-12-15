import { WatchHeader } from "@/components/watch-header"
import { WatchHero } from "@/components/watch-hero"
import { WatchFeatures } from "@/components/watch-features"
import { ProductHighlights } from "@/components/product-highlights"
import { ContactSection } from "@/components/contact-section"
import { WatchFooter } from "@/components/watch-footer"

export default function Home() {
  return (
    <>
      <WatchHeader />
      <main className="min-h-screen">
        <WatchHero />
        <WatchFeatures />
        <ProductHighlights />
        <ContactSection />
      </main>
      <WatchFooter />
    </>
  )
}
