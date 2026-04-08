const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { getAvailability, createBooking, getMyBooking } = require("../controllers/bookingController");

const router = express.Router();

router.get("/availability", protect, getAvailability);
router.get("/me", protect, getMyBooking);
router.post("/", protect, createBooking);

module.exports = router;

