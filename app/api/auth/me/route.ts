import { NextResponse } from "next/server"
import { usersStore, sessionsStore } from "@/lib/store"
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

    const user = usersStore.find((u) => u.id === userId)
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 })
    }

    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      success: true,
      data: { user: userWithoutPassword },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to get user" }, { status: 500 })
  }
}
