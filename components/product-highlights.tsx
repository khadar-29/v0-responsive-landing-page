import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const highlights = [
  {
    brand: "Rolex",
    model: "Submariner",
    price: "$12,500",
    image: "/luxury-rolex-submariner-watch.jpg",
    description: "Iconic dive watch with legendary precision",
  },
  {
    brand: "Patek Philippe",
    model: "Nautilus",
    price: "$35,000",
    image: "/patek-philippe-nautilus-luxury-watch.jpg",
    description: "Prestigious sports watch with elegant design",
  },
  {
    brand: "Omega",
    model: "Speedmaster",
    price: "$8,500",
    image: "/omega-speedmaster-moonwatch.jpg",
    description: "The legendary Moonwatch chronograph",
  },
]

export function ProductHighlights() {
  return (
    <section id="highlights" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Featured Timepieces</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our most sought-after luxury watches
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {highlights.map((watch, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="aspect-square overflow-hidden bg-muted/30">
                <img
                  src={watch.image || "/placeholder.svg"}
                  alt={`${watch.brand} ${watch.model} - ${watch.description}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-accent font-medium mb-1">{watch.brand}</div>
                <h3 className="text-2xl font-serif font-bold mb-2">{watch.model}</h3>
                <p className="text-sm text-muted-foreground mb-3">{watch.description}</p>
                <div className="text-xl font-semibold mb-4">{watch.price}</div>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/signin">View Details</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/signin">View Full Collection</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
