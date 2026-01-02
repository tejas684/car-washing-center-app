import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Shield, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-secondary to-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Premium Car Wash & Detailing Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
            Give your car the care it deserves. Professional washing, detailing, and maintenance services at your
            fingertips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="w-full sm:w-auto">
                Book Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                View Services
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border border-border">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Premium Quality</h3>
            <p className="text-sm text-muted-foreground">
              Top-grade products and professional equipment for the best results
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border border-border">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Trusted Service</h3>
            <p className="text-sm text-muted-foreground">Experienced professionals handling your vehicle with care</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border border-border">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Quick & Easy</h3>
            <p className="text-sm text-muted-foreground">Book online and get your car serviced at your convenience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
