import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { services } from "@/lib/data"

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Our Services</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From quick washes to complete detailing, we offer a range of services to keep your car looking its best.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>

          {/* Pricing Comparison */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Service Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-card rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-muted">
                    <th className="text-left p-4 font-semibold text-foreground">Feature</th>
                    {services.map((service) => (
                      <th key={service.id} className="text-center p-4 font-semibold text-foreground">
                        {service.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="p-4 text-muted-foreground">Price</td>
                    {services.map((service) => (
                      <td key={service.id} className="text-center p-4 font-semibold text-primary">
                        ₹{service.price}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 text-muted-foreground">Duration</td>
                    {services.map((service) => (
                      <td key={service.id} className="text-center p-4 text-foreground">
                        {service.duration} mins
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 text-muted-foreground">Exterior Wash</td>
                    {services.map((service) => (
                      <td key={service.id} className="text-center p-4 text-primary">
                        ✓
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 text-muted-foreground">Interior Clean</td>
                    {services.map((service) => (
                      <td key={service.id} className="text-center p-4">
                        {service.id === "1" || service.id === "4" ? (
                          <span className="text-muted-foreground">-</span>
                        ) : (
                          <span className="text-primary">✓</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-border">
                    <td className="p-4 text-muted-foreground">Wax Coating</td>
                    {services.map((service) => (
                      <td key={service.id} className="text-center p-4">
                        {service.id === "3" ? (
                          <span className="text-primary">✓</span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
