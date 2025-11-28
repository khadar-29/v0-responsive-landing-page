import { Shield, Clock, Award, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"

const features = [
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every timepiece comes with a certificate of authenticity and manufacturer warranty.",
  },
  {
    icon: Clock,
    title: "Expert Curation",
    description: "Our specialists handpick each watch to ensure exceptional quality and craftsmanship.",
  },
  {
    icon: Award,
    title: "Luxury Brands",
    description: "Access to the world's most prestigious watch brands, all in one place.",
  },
  {
    icon: Sparkles,
    title: "White Glove Service",
    description: "Complimentary servicing, maintenance support, and lifetime customer care.",
  },
]

export function WatchFeatures() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Why Choose Chronos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience unparalleled service and access to the finest timepieces
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-border">
              <div className="mb-4 p-3 bg-accent/10 rounded-lg w-fit">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
