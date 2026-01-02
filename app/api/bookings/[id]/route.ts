import { NextResponse } from "next/server"
import { bookingsStore, sessionsStore } from "@/lib/store"
import { cookies } from "next/headers"

// Get single booking
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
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
    const booking = bookingsStore.find((b) => b.id === id && b.userId === userId)

    if (!booking) {
      return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: { booking },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch booking" }, { status: 500 })
  }
}

// Cancel booking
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
    const bookingIndex = bookingsStore.findIndex((b) => b.id === id && b.userId === userId)

    if (bookingIndex === -1) {
      return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 })
    }

    // Update status to cancelled
    bookingsStore[bookingIndex].status = "cancelled"

    return NextResponse.json({
      success: true,
      data: { booking: bookingsStore[bookingIndex] },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to cancel booking" }, { status: 500 })
  }
}
