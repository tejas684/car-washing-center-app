import { NextResponse } from "next/server"
import { bookingsStore, usersStore, sessionsStore } from "@/lib/store"
import { cookies } from "next/headers"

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

    // Check if user is admin
    const user = usersStore.find((u) => u.id === userId)
    if (!user || user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 })
    }

    // Return all bookings for admin
    return NextResponse.json({
      success: true,
      data: { bookings: bookingsStore },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch bookings" }, { status: 500 })
  }
}
