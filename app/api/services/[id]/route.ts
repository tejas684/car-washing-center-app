import { NextResponse } from "next/server"
import { servicesStore } from "@/lib/store"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const service = servicesStore.find((s) => s.id === id)

    if (!service) {
      return NextResponse.json({ success: false, error: "Service not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: { service },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch service" }, { status: 500 })
  }
}
