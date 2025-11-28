"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export function WatchHeader({ showAuth = false }: { showAuth?: boolean }) {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string } | null>(null)

  useEffect(() => {
    if (showAuth) {
      const currentUser = localStorage.getItem("currentUser")
      if (currentUser) {
        setUser(JSON.parse(currentUser))
      } else {
        router.push("/signin")
      }
    }
  }, [showAuth, router])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-serif font-bold">CHRONOS</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/#features" className="text-sm hover:text-accent transition-colors">
            Features
          </Link>
          <Link href="/#highlights" className="text-sm hover:text-accent transition-colors">
            Collection
          </Link>
          <Link href="/#contact" className="text-sm hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {showAuth && user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:block">{user.email}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            !showAuth && (
              <Button asChild className="ml-2">
                <Link href="/signin">Get Started</Link>
              </Button>
            )
          )}
        </div>
      </div>
    </header>
  )
}
