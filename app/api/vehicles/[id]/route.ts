import { NextResponse } from "next/server"
import { vehiclesStore, sessionsStore } from "@/lib/store"
import { cookies } from "next/headers"

// Delete vehicle
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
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

    const { id } = await params
    const vehicleIndex = vehiclesStore.findIndex((v) => v.id === id && v.userId === userId)

    if (vehicleIndex === -1) {
      return NextResponse.json({ success: false, error: "Vehicle not found" }, { status: 404 })
    }

    vehiclesStore.splice(vehicleIndex, 1)

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete vehicle" }, { status: 500 })
  }
}
