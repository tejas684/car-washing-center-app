import express from "express"
import { v4 as uuidv4 } from "uuid"
import db from "../config/db.js"
import { authenticateToken } from "../middleware/auth.js"

const router = express.Router()

// Get user vehicles
router.get("/", authenticateToken, async (req, res) => {
  try {
    const [vehicles] = await db.query("SELECT * FROM vehicles WHERE user_id = ?", [req.user.id])
    res.json(vehicles)
  } catch (error) {
    console.error("Get vehicles error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Add vehicle
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { make, model, number, type } = req.body
    const vehicleId = uuidv4()

    await db.query(
      `
      INSERT INTO vehicles (id, user_id, make, model, number, type)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
      [vehicleId, req.user.id, make, model, number, type],
    )

    const [vehicles] = await db.query("SELECT * FROM vehicles WHERE id = ?", [vehicleId])
    res.status(201).json(vehicles[0])
  } catch (error) {
    console.error("Add vehicle error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Delete vehicle
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    await db.query("DELETE FROM vehicles WHERE id = ? AND user_id = ?", [req.params.id, req.user.id])
    res.json({ success: true })
  } catch (error) {
    console.error("Delete vehicle error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

export default router
