import { SignUpForm } from "@/components/signup-form"
import { WatchHeader } from "@/components/watch-header"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign Up - Create Account | Chronos Luxury Timepieces",
  description:
    "Create your Chronos account to explore our exclusive collection of 100+ luxury watches from the world's most prestigious brands. Join today and discover timeless elegance.",
  openGraph: {
    title: "Sign Up - Chronos Luxury Timepieces",
    description: "Create your account and explore luxury timepieces",
    type: "website",
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SignUpPage() {
  return (
    <>
      <WatchHeader />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-serif font-bold mb-2">Join Chronos</h1>
              <p className="text-muted-foreground">Create your account to explore luxury timepieces</p>
            </div>
            <SignUpForm />
            <p className="text-center mt-6 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/signin" className="text-accent hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
