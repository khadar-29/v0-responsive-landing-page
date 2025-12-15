import { SignInForm } from "@/components/signin-form"
import { WatchHeader } from "@/components/watch-header"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign In - Chronos Luxury Timepieces",
  description:
    "Sign in to your Chronos account to explore our exclusive collection of luxury watches from the world's finest brands.",
  openGraph: {
    title: "Sign In - Chronos Luxury Timepieces",
    description: "Access your Chronos account",
    type: "website",
  },
}

export default function SignInPage() {
  return (
    <main className="min-h-screen">
      <WatchHeader />
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif font-bold mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your Chronos account</p>
          </div>
          <SignInForm />
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup" className="text-accent hover:underline font-medium">
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
