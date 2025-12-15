"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { watchData } from "@/lib/watch-data"

export function CatalogContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<string>("all")

  const brands = ["all", ...Array.from(new Set(watchData.map((w) => w.brand)))]

  const filteredWatches = useMemo(() => {
    return watchData.filter((watch) => {
      const matchesSearch =
        watch.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        watch.brand.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesBrand = selectedBrand === "all" || watch.brand === selectedBrand

      let matchesPrice = true
      if (priceRange !== "all") {
        const price = watch.price
        if (priceRange === "under5k") matchesPrice = price < 5000
        else if (priceRange === "5k-15k") matchesPrice = price >= 5000 && price < 15000
        else if (priceRange === "15k-30k") matchesPrice = price >= 15000 && price < 30000
        else if (priceRange === "over30k") matchesPrice = price >= 30000
      }

      return matchesSearch && matchesBrand && matchesPrice
    })
  }, [searchQuery, selectedBrand, priceRange])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2">Watch Collection</h1>
        <p className="text-lg text-muted-foreground">
          Browse our curated selection of luxury timepieces from the world's finest brands
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            placeholder="Search by brand or model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            aria-label="Search watches"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label htmlFor="brand-filter" className="block text-sm font-medium mb-2">
              Brand
            </label>
            <select
              id="brand-filter"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 border border-input bg-background rounded-md"
              aria-label="Filter by brand"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === "all" ? "All Brands" : brand}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label htmlFor="price-filter" className="block text-sm font-medium mb-2">
              Price Range
            </label>
            <select
              id="price-filter"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full px-3 py-2 border border-input bg-background rounded-md"
              aria-label="Filter by price range"
            >
              <option value="all">All Prices</option>
              <option value="under5k">Under $5,000</option>
              <option value="5k-15k">$5,000 - $15,000</option>
              <option value="15k-30k">$15,000 - $30,000</option>
              <option value="over30k">Over $30,000</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-4 text-muted-foreground" role="status" aria-live="polite">
        Showing {filteredWatches.length} of {watchData.length} watches
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredWatches.map((watch) => (
          <Card key={watch.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="aspect-square overflow-hidden bg-muted/30">
              <img
                src={watch.image || "/placeholder.svg"}
                alt={`${watch.brand} ${watch.model} luxury watch - $${watch.price.toLocaleString()}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-4">
              <div className="text-sm text-accent font-medium mb-1">{watch.brand}</div>
              <h3 className="font-semibold mb-2 line-clamp-1">{watch.model}</h3>
              <div className="text-lg font-bold mb-3">${watch.price.toLocaleString()}</div>
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredWatches.length === 0 && (
        <div className="text-center py-16" role="status">
          <p className="text-muted-foreground text-lg">No watches found matching your criteria</p>
        </div>
      )}
    </div>
  )
}
