import Link from "next/link"

export function WatchFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif font-bold text-xl mb-4">CHRONOS</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your destination for authentic luxury timepieces from the world's finest brands.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/catalog" className="hover:text-accent transition-colors">
                  All Watches
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-accent transition-colors">
                  Men's Watches
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-accent transition-colors">
                  Women's Watches
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="hover:text-accent transition-colors">
                  Limited Editions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#features" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Warranty
                </Link>
              </li>
              <li>
                <Link href="/#" className="hover:text-accent transition-colors">
                  Returns
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Chronos Luxury Timepieces. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
