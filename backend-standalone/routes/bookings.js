import express from "express"
import { v4 as uuidv4 } from "uuid"
import db from "../config/db.js"
import { authenticateToken } from "../middleware/auth.js"

const router = express.Router()

// Get user bookings
router.get("/", authenticateToken, async (req, res) => {
  try {
    const [bookings] = await db.query(
      `
      SELECT b.*, s.name as service_name, v.make, v.model, v.number as vehicle_number
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      JOIN vehicles v ON b.vehicle_id = v.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC
    `,
      [req.user.id],
    )

    res.json(bookings)
  } catch (error) {
    console.error("Get bookings error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Create booking
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { serviceId, vehicleId, date, timeSlot, totalAmount } = req.body
    const bookingId = uuidv4()

    await db.query(
      `
      INSERT INTO bookings (id, user_id, service_id, vehicle_id, date, time_slot, total_amount, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `,
      [bookingId, req.user.id, serviceId, vehicleId, date, timeSlot, totalAmount],
    )

    const [bookings] = await db.query("SELECT * FROM bookings WHERE id = ?", [bookingId])
    res.status(201).json(bookings[0])
  } catch (error) {
    console.error("Create booking error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Update booking
router.patch("/:id", authenticateToken, async (req, res) => {
  try {
    const { status } = req.body

    await db.query("UPDATE bookings SET status = ? WHERE id = ? AND user_id = ?", [status, req.params.id, req.user.id])

    res.json({ success: true })
  } catch (error) {
    console.error("Update booking error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

export default router
