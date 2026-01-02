import { NextResponse } from "next/server"
import { bookingsStore, usersStore, vehiclesStore, servicesStore, sessionsStore, generateId } from "@/lib/store"
import { cookies } from "next/headers"
import type { Booking } from "@/lib/types"

// Get user's bookings
export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 })
    }

    const userId = sessionsStore.get(token)
    if (!userId) {
      return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 })
    }

    const userBookings = bookingsStore.filter((b) => b.userId === userId)

    return NextResponse.json({
      success: true,
      data: { bookings: userBookings },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch bookings" }, { status: 500 })
  }
}

// Create new booking
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 })
    }

    const userId = sessionsStore.get(token)
    if (!userId) {
      return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 })
    }

    const user = usersStore.find((u) => u.id === userId)
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 })
    }

    const body = await request.json()
    const { serviceId, vehicleId, date, time } = body

    // Validate required fields
    if (!serviceId || !vehicleId || !date || !time) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 })
    }

    // Get service details
    const service = servicesStore.find((s) => s.id === serviceId)
    if (!service) {
      return NextResponse.json({ success: false, error: "Service not found" }, { status: 404 })
    }

    // Get vehicle details
    const vehicle = vehiclesStore.find((v) => v.id === vehicleId && v.userId === userId)
    if (!vehicle) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 })
    }

    // Calculate price with vehicle type multiplier
    const vehicleMultipliers: Record<string, number> = {
      sedan: 1,
      suv: 1.3,
      hatchback: 0.9,
      luxury: 1.5,
      bike: 0.5,
    }
    const multiplier = vehicleMultipliers[vehicle.type] || 1
    const amount = Math.round(service.price * multiplier)

    // Create booking
    const newBooking: Booking = {
      id: generateId("B"),
      userId,
      customerName: user.name,
      customerPhone: user.phone,
      serviceId: service.id,
      serviceName: service.name,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      vehicleNumber: vehicle.number,
      date,
      time,
      status: "pending",
      amount,
      assignedTo: "Unassigned",
      createdAt: new Date().toISOString().split("T")[0],
    }

    bookingsStore.push(newBooking)

    return NextResponse.json({
      success: true,
      data: { booking: newBooking },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create booking" }, { status: 500 })
  }
}
