import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { v4 as uuidv4 } from "uuid"
import db from "../config/db.js"

const router = express.Router()

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body

    // Check if user exists
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email])
    if (existing.length > 0) {
      return res.status(400).json({ error: "Email already registered" })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    await db.query("INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)", [
      userId,
      name,
      email,
      hashedPassword,
      phone,
      "customer",
    ])

    const token = jwt.sign({ id: userId, email, role: "customer" }, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    })

    res.json({
      token,
      user: { id: userId, name, email, phone, role: "customer" },
    })
  } catch (error) {
    console.error("Register error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email])
    if (users.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const user = users[0]
    const validPassword = await bcrypt.compare(password, user.password)
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || "secret", {
      expiresIn: "7d",
    })

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get current user
router.get("/me", async (req, res) => {
  const authHeader = req.headers["authorization"]
  const token = authHeader && authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json({ error: "Not authenticated" })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret")
    const [users] = await db.query("SELECT id, name, email, phone, role FROM users WHERE id = ?", [decoded.id])

    if (users.length === 0) {
      return res.status(404).json({ error: "User not found" })
    }

    res.json({ user: users[0] })
  } catch (error) {
    res.status(403).json({ error: "Invalid token" })
  }
})

export default router
