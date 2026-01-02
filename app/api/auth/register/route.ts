import { NextResponse } from "next/server"
import { usersStore, generateId } from "@/lib/store"
import type { User } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, password } = body

    // Validate required fields
    if (!name || !email || !phone || !password) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = usersStore.find((u) => u.email === email)
    if (existingUser) {
      return NextResponse.json({ success: false, error: "User with this email already exists" }, { status: 400 })
    }

    // Create new user
    const newUser: User = {
      id: generateId("user"),
      name,
      email,
      phone,
      password, // In production, hash this password
      role: "customer",
      createdAt: new Date().toISOString().split("T")[0],
    }

    usersStore.push(newUser)

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      success: true,
      data: { user: userWithoutPassword },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Registration failed" }, { status: 500 })
  }
}
