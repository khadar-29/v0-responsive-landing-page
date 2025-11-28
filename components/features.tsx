import { Card, CardContent } from "@/components/ui/card"
import { Bot, Workflow, BarChart3, Zap, Lock, Globe } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "AI-Powered Automation",
    description:
      "Intelligent workflows that learn and adapt to your team's unique processes, saving hours of manual work every day.",
  },
  {
    icon: Workflow,
    title: "Seamless Integrations",
    description: "Connect with 100+ tools and platforms. Sync data effortlessly across your entire tech stack.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track performance metrics and gain actionable insights with advanced reporting and dashboards.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built for speed. Process thousands of workflows per second with 99.9% uptime guaranteed.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance with SOC 2, GDPR, and HIPAA standards to keep your data safe.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy anywhere in the world with edge computing and CDN support for optimal performance.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
            Everything you need to <span className="text-accent">scale faster</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Powerful features designed to help teams automate, collaborate, and innovate at the speed of thought.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="bg-card border-border hover:border-accent/50 transition-colors">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
