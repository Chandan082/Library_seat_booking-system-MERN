const Booking = require("../models/Booking");

async function getAllBookings(_req, res, next) {
  try {
    const bookings = await Booking.find({})
      .sort({ bookedAt: 1 })
      .limit(100)
      .lean();

    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllBookings };

