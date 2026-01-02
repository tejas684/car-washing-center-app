// In-memory database store for the car washing app
// In production, replace with actual database calls

import type { User, Vehicle, Booking, Service, Staff } from "./types"

// Services data
export const servicesStore: Service[] = [
  {
    id: "1",
    name: "Basic Wash",
    description: "Exterior wash with hand dry",
    price: 299,
    duration: 30,
    image: "/car-exterior-wash-with-soap-bubbles.jpg",
    features: ["Exterior Wash", "Hand Dry", "Tire Shine"],
  },
  {
    id: "2",
    name: "Premium Wash",
    description: "Full interior and exterior cleaning",
    price: 599,
    duration: 60,
    image: "/premium-car-wash-interior-cleaning.jpg",
    features: ["Exterior Wash", "Interior Vacuum", "Dashboard Polish", "Window Cleaning", "Air Freshener"],
  },
  {
    id: "3",
    name: "Deluxe Detailing",
    description: "Complete detailing with wax coating",
    price: 1299,
    duration: 120,
    image: "/car-detailing-wax-polish-shine.jpg",
    features: ["Full Wash", "Clay Bar Treatment", "Wax Coating", "Leather Conditioning", "Engine Bay Clean"],
  },
  {
    id: "4",
    name: "Express Wash",
    description: "Quick exterior wash for busy schedules",
    price: 149,
    duration: 15,
    image: "/quick-express-car-wash.jpg",
    features: ["Quick Rinse", "Foam Wash", "Air Dry"],
  },
]

// Users store with default admin and customer
export const usersStore: User[] = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@sparklewash.com",
    phone: "+91 98765 00000",
    password: "admin123", // In production, use hashed passwords
    role: "admin",
    createdAt: "2025-01-01",
  },
  {
    id: "user-1",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    password: "user123",
    role: "customer",
    createdAt: "2025-12-15",
  },
]

// Vehicles store
export const vehiclesStore: Vehicle[] = [
  { id: "v1", userId: "user-1", name: "Honda City", number: "MH12AB1234", type: "sedan" },
  { id: "v2", userId: "user-1", name: "BMW X5", number: "MH14CD5678", type: "suv" },
]

// Bookings store
export const bookingsStore: Booking[] = [
  {
    id: "B001",
    userId: "user-1",
    customerName: "Rahul Sharma",
    customerPhone: "+91 98765 43210",
    serviceId: "2",
    serviceName: "Premium Wash",
    vehicleId: "v1",
    vehicleName: "Honda City",
    vehicleNumber: "MH12AB1234",
    date: "2026-01-05",
    time: "10:00 AM",
    status: "completed",
    amount: 599,
    assignedTo: "Amit Kumar",
    createdAt: "2026-01-04",
  },
  {
    id: "B002",
    userId: "user-1",
    customerName: "Rahul Sharma",
    customerPhone: "+91 98765 43210",
    serviceId: "3",
    serviceName: "Deluxe Detailing",
    vehicleId: "v2",
    vehicleName: "BMW X5",
    vehicleNumber: "MH14CD5678",
    date: "2026-01-08",
    time: "02:00 PM",
    status: "confirmed",
    amount: 1689,
    assignedTo: "Manoj Singh",
    createdAt: "2026-01-06",
  },
  {
    id: "B003",
    userId: "user-1",
    customerName: "Rahul Sharma",
    customerPhone: "+91 98765 43210",
    serviceId: "1",
    serviceName: "Basic Wash",
    vehicleId: "v1",
    vehicleName: "Honda City",
    vehicleNumber: "MH12AB1234",
    date: "2026-01-01",
    time: "09:30 AM",
    status: "in-progress",
    amount: 299,
    assignedTo: "Ravi Verma",
    createdAt: "2025-12-30",
  },
]

// Staff store
export const staffStore: Staff[] = [
  { id: "S1", name: "Amit Kumar", role: "Senior Washer", status: "active", todayJobs: 3 },
  { id: "S2", name: "Ravi Verma", role: "Washer", status: "active", todayJobs: 2 },
  { id: "S3", name: "Suresh Yadav", role: "Detailer", status: "active", todayJobs: 1 },
  { id: "S4", name: "Vijay Patil", role: "Washer", status: "break", todayJobs: 2 },
  { id: "S5", name: "Manoj Singh", role: "Senior Detailer", status: "active", todayJobs: 2 },
]

// Session store for auth (in production, use JWT or session cookies)
export const sessionsStore: Map<string, string> = new Map() // token -> userId

// Helper functions
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function generateToken(): string {
  return Math.random().toString(36).substr(2) + Math.random().toString(36).substr(2)
}
