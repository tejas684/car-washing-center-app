import { NextResponse } from "next/server"
import { servicesStore } from "@/lib/store"

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: { services: servicesStore },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch services" }, { status: 500 })
  }
}
