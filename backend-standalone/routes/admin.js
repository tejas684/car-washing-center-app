import express from "express"
import db from "../config/db.js"
import { authenticateToken, isAdmin } from "../middleware/auth.js"

const router = express.Router()

// Get dashboard stats
router.get("/stats", authenticateToken, isAdmin, async (req, res) => {
  try {
    const [totalBookings] = await db.query("SELECT COUNT(*) as count FROM bookings")
    const [todayBookings] = await db.query("SELECT COUNT(*) as count FROM bookings WHERE date = CURDATE()")
    const [totalRevenue] = await db.query('SELECT SUM(total_amount) as total FROM bookings WHERE status = "completed"')
    const [totalCustomers] = await db.query('SELECT COUNT(*) as count FROM users WHERE role = "customer"')

    res.json({
      totalBookings: totalBookings[0].count,
      todayBookings: todayBookings[0].count,
      totalRevenue: totalRevenue[0].total || 0,
      totalCustomers: totalCustomers[0].count,
    })
  } catch (error) {
    console.error("Get stats error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get all bookings (admin)
router.get("/bookings", authenticateToken, isAdmin, async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT b.*, u.name as customer_name, u.phone as customer_phone,
             s.name as service_name, v.make, v.model, v.number as vehicle_number,
             staff.name as staff_name
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN services s ON b.service_id = s.id
      JOIN vehicles v ON b.vehicle_id = v.id
      LEFT JOIN users staff ON b.staff_id = staff.id
      ORDER BY b.created_at DESC
    `)

    res.json(bookings)
  } catch (error) {
    console.error("Get admin bookings error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Update booking (admin)
router.patch("/bookings/:id", authenticateToken, isAdmin, async (req, res) => {
  try {
    const { status, staffId } = req.body

    if (status) {
      await db.query("UPDATE bookings SET status = ? WHERE id = ?", [status, req.params.id])
    }
    if (staffId) {
      await db.query("UPDATE bookings SET staff_id = ? WHERE id = ?", [staffId, req.params.id])
    }

    res.json({ success: true })
  } catch (error) {
    console.error("Update booking error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get all staff
router.get("/staff", authenticateToken, isAdmin, async (req, res) => {
  try {
    const [staff] = await db.query('SELECT id, name, email, phone FROM users WHERE role = "staff"')
    res.json(staff)
  } catch (error) {
    console.error("Get staff error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

export default router
