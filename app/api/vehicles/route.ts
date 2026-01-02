import { NextResponse } from "next/server"
import { vehiclesStore, sessionsStore, generateId } from "@/lib/store"
import { cookies } from "next/headers"
import type { Vehicle } from "@/lib/types"

// Get user's vehicles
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

    const userVehicles = vehiclesStore.filter((v) => v.userId === userId)

    return NextResponse.json({
      success: true,
      data: { vehicles: userVehicles },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch vehicles" }, { status: 500 })
  }
}

// Add new vehicle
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

    const body = await request.json()
    const { name, number, type } = body

    // Validate required fields
    if (!name || !number || !type) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 })
    }

    // Check if vehicle number already exists
    const existingVehicle = vehiclesStore.find((v) => v.number === number)
    if (existingVehicle) {
      return NextResponse.json({ success: false, error: "Vehicle with this number already exists" }, { status: 400 })
    }

    const newVehicle: Vehicle = {
      id: generateId("v"),
      userId,
      name,
      number,
      type,
    }

    vehiclesStore.push(newVehicle)

    return NextResponse.json({
      success: true,
      data: { vehicle: newVehicle },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to add vehicle" }, { status: 500 })
  }
}
