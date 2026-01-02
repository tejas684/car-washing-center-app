import express from "express"
import db from "../config/db.js"

const router = express.Router()

// Get all services
router.get("/", async (req, res) => {
  try {
    const [services] = await db.query("SELECT * FROM services")

    // Parse JSON features
    const parsedServices = services.map((service) => ({
      ...service,
      features: JSON.parse(service.features || "[]"),
    }))

    res.json(parsedServices)
  } catch (error) {
    console.error("Get services error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get single service
router.get("/:id", async (req, res) => {
  try {
    const [services] = await db.query("SELECT * FROM services WHERE id = ?", [req.params.id])

    if (services.length === 0) {
      return res.status(404).json({ error: "Service not found" })
    }

    const service = {
      ...services[0],
      features: JSON.parse(services[0].features || "[]"),
    }

    res.json(service)
  } catch (error) {
    console.error("Get service error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

export default router
