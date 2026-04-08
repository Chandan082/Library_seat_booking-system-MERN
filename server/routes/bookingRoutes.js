const express = require("express");

const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getAvailability, createBooking, getAllBookings } = require("../controllers/bookingController");

const router = express.Router();

// Compatibility endpoint (older frontend): event seat availability
// Usage: GET /api/bookings/availability?eventId=<id>
router.get("/availability", protect, getAvailability);

// User: create booking
router.post("/", protect, createBooking);

// Admin: list all bookings
router.get("/", protect, adminOnly, getAllBookings);

module.exports = router;

