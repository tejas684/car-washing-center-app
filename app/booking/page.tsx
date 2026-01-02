import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"
import { Suspense } from "react"

export default function BookingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">Book Your Appointment</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select your service, choose a time slot, and we&apos;ll take care of the rest.
            </p>
          </div>
          <Suspense fallback={<div className="text-center">Loading...</div>}>
            <BookingForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  )
}
