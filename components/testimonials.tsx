import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "FlowAI has completely transformed how our team operates. We've saved over 20 hours per week on repetitive tasks.",
    author: "Sarah Johnson",
    role: "Head of Operations",
    company: "TechStart Inc.",
    rating: 5,
  },
  {
    quote:
      "The AI automation is incredibly intuitive. We automated our entire customer onboarding process in just two days.",
    author: "Michael Chen",
    role: "CTO",
    company: "InnovateCo",
    rating: 5,
  },
  {
    quote: "Best productivity tool we've ever used. The ROI was immediate and our team actually enjoys using it.",
    author: "Emily Rodriguez",
    role: "Product Manager",
    company: "CloudSync",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
            Loved by <span className="text-accent">10,000+ teams</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            See what our customers have to say about transforming their workflows with FlowAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">{testimonial.quote}</p>
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
