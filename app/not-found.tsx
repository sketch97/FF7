import type { Metadata } from "next"
import Link from "next/link"
import { Radio } from "lucide-react"
import { VHSBackground } from "@/components/vhs-background"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Signal Lost | F.F.F. UNION",
  description: "The frequency you tuned to does not exist. Return to the F.F.F. UNION network.",
}

export default function NotFound() {
  return (
    <div className="min-h-screen relative">
      <VHSBackground />
      <Navigation />

      <main className="relative z-10 pt-20">
        <section className="py-24 lg:py-32">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-panel mb-8">
              <Radio className="w-4 h-4 text-[#8b0000]" />
              <span className="text-xs font-mono tracking-wider text-muted-foreground">
                TRANSMISSION NOT FOUND
              </span>
            </div>

            <p className="text-7xl lg:text-9xl font-bold text-[#8b0000] vhs-text-glow mb-4">
              404
            </p>

            <h1 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6 vhs-text-glow text-balance">
              Signal Lost
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
              The frequency you tuned to isn&apos;t broadcasting. The channel may have moved or
              never existed—retune to a known signal below.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-8 py-3 bg-[#8b0000] hover:bg-[#a00000] text-white font-semibold tracking-wide transition-colors"
              >
                Return Home
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-[#8b0000]/50 text-foreground hover:bg-[#8b0000]/10 hover:border-[#8b0000] font-semibold tracking-wide transition-colors"
              >
                Signal Directory
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
