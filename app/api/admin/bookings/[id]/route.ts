import { NextResponse } from "next/server"
import { bookingsStore, usersStore, sessionsStore } from "@/lib/store"
import { cookies } from "next/headers"

// Update booking (status, assignment)
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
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

    const { id } = await params
    const bookingIndex = bookingsStore.findIndex((b) => b.id === id)

    if (bookingIndex === -1) {
      return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 })
    }

    const body = await request.json()
    const { status, assignedTo } = body

    // Update booking
    if (status) {
      bookingsStore[bookingIndex].status = status
    }
    if (assignedTo) {
      bookingsStore[bookingIndex].assignedTo = assignedTo
    }

    return NextResponse.json({
      success: true,
      data: { booking: bookingsStore[bookingIndex] },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update booking" }, { status: 500 })
  }
}
