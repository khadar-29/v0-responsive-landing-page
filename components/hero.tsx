import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative">
        <div className="text-center space-y-8">
          {/* Announcement badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-sm text-accent">
            <Zap className="h-4 w-4" />
            <span>AI-powered automation is here</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            The complete platform to <span className="text-accent">automate workflows</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            Empower your team to work smarter, not harder. FlowAI uses intelligent automation to streamline tasks and
            boost productivity by up to 10x.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Watch Demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-12">
            <p className="text-sm text-muted-foreground mb-6">Trusted by innovative teams worldwide</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              <div className="text-2xl font-bold">Acme Corp</div>
              <div className="text-2xl font-bold">TechStart</div>
              <div className="text-2xl font-bold">InnovateCo</div>
              <div className="text-2xl font-bold">CloudSync</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
