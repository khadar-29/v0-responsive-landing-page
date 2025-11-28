import { Button } from "@/components/ui/button"
import Link from "next/link"

export function WatchHero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full">
            <span className="text-sm font-medium text-accent">Premium Collection 2024</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance leading-tight">
            Timeless Elegance on Your Wrist
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
            Discover the world's most prestigious luxury timepieces. From Swiss craftsmanship to Japanese precision,
            find your perfect watch.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <Link href="/signin">Explore Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-serif font-bold mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Luxury Watches</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold mb-1">10</div>
              <div className="text-sm text-muted-foreground">Premium Brands</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Expert Support</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
