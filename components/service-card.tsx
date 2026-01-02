import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Clock, Check } from "lucide-react"

interface ServiceCardProps {
  id: string
  name: string
  description: string
  price: number
  duration: number
  image: string
  features: string[]
}

export function ServiceCard({ id, name, description, price, duration, image, features }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <span className="text-xl font-bold text-primary">₹{price}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <Clock className="h-4 w-4" />
          <span>{duration} mins</span>
        </div>
        <ul className="space-y-1">
          {features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Link href={`/booking?service=${id}`} className="w-full">
          <Button className="w-full">Book Now</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
