"use client"

import * as React from "react"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const theme = localStorage.getItem("theme") || "light"
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [])

  if (!mounted) {
    return <>{children}</>
  }

  return <>{children}</>
}
