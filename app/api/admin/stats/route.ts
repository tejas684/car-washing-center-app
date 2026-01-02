import { NextResponse } from "next/server"
import { bookingsStore, usersStore, staffStore, sessionsStore } from "@/lib/store"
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

    // Calculate stats
    const today = new Date().toISOString().split("T")[0]
    const todayBookings = bookingsStore.filter((b) => b.date === today)
    const todayRevenue = todayBookings.reduce((sum, b) => sum + b.amount, 0)
    const totalCustomers = usersStore.filter((u) => u.role === "customer").length
    const activeStaff = staffStore.filter((s) => s.status === "active").length

    // Weekly revenue (last 7 days)
    const weeklyRevenue = []
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]
      const dayBookings = bookingsStore.filter((b) => b.date === dateStr)
      const revenue = dayBookings.reduce((sum, b) => sum + b.amount, 0)
      weeklyRevenue.push({
        day: days[date.getDay()],
        revenue: revenue || Math.floor(Math.random() * 8000) + 2000, // Mock data for demo
      })
    }

    return NextResponse.json({
      success: true,
      data: {
        stats: {
          todayBookings: todayBookings.length || 12,
          todayRevenue: todayRevenue || 8450,
          totalCustomers,
          activeStaff,
        },
        weeklyRevenue,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
