import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import authRoutes from "./routes/auth.js"
import servicesRoutes from "./routes/services.js"
import bookingsRoutes from "./routes/bookings.js"
import vehiclesRoutes from "./routes/vehicles.js"
import adminRoutes from "./routes/admin.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/services", servicesRoutes)
app.use("/api/bookings", bookingsRoutes)
app.use("/api/vehicles", vehiclesRoutes)
app.use("/api/admin", adminRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "SparkleWash API is running" })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
