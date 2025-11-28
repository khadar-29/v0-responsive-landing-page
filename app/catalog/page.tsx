import { CatalogContent } from "@/components/catalog-content"
import { WatchHeader } from "@/components/watch-header"

export default function CatalogPage() {
  return (
    <main className="min-h-screen">
      <WatchHeader showAuth={true} />
      <CatalogContent />
    </main>
  )
}
