const express = require("express");

const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getAllBookings } = require("../controllers/adminController");

const router = express.Router();

router.get("/bookings", protect, adminOnly, getAllBookings);

module.exports = router;

