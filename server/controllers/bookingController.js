const Booking = require("../models/Booking");
const User = require("../models/User");

const TOTAL_SEATS = 100;

async function getAvailability(_req, res, next) {
  try {
    const bookings = await Booking.find({}, { seatNumber: 1, _id: 0 }).lean();
    const bookedSeats = new Set(bookings.map((b) => b.seatNumber));

    const seats = Array.from({ length: TOTAL_SEATS }, (_, i) => {
      const seatNumber = i + 1;
      return { seatNumber, available: !bookedSeats.has(seatNumber) };
    });

    res.json({
      totalSeats: TOTAL_SEATS,
      bookedCount: bookings.length,
      full: bookings.length >= TOTAL_SEATS,
      seats,
    });
  } catch (err) {
    next(err);
  }
}

async function getMyBooking(req, res, next) {
  try {
    const booking = await Booking.findOne({ user: req.user._id }).lean();
    res.json({ booking: booking || null });
  } catch (err) {
    next(err);
  }
}

async function createBooking(req, res, next) {
  try {
    const { seatNumber } = req.body;
    const seat = Number(seatNumber);

    if (!Number.isInteger(seat) || seat < 1 || seat > TOTAL_SEATS) {
      res.status(400);
      throw new Error("Seat number must be an integer between 1 and 100");
    }

    const existingUserBooking = await Booking.findOne({ user: req.user._id }).lean();
    if (existingUserBooking) {
      res.status(409);
      throw new Error("You already have a booking");
    }

    const bookedCount = await Booking.countDocuments();
    if (bookedCount >= TOTAL_SEATS) {
      res.status(409);
      throw new Error("Library is full");
    }

    const user = await User.findById(req.user._id).select("-passwordHash");
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (!user.fullName || !user.collegeHostel || !user.roomNumber) {
      res.status(400);
      throw new Error("Please complete your profile before booking");
    }

    try {
      const booking = await Booking.create({
        user: user._id,
        seatNumber: seat,
        fullName: user.fullName,
        email: user.email,
        collegeHostel: user.collegeHostel,
        roomNumber: user.roomNumber,
      });

      res.status(201).json({ booking });
    } catch (err) {
      // Enforce first-come-first-served using unique indexes.
      // If two users try to book the same seat at the same time, Mongo will reject one.
      if (err && err.code === 11000) {
        res.status(409);
        return next(new Error("Seat already booked. Please choose another seat."));
      }
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

module.exports = { getAvailability, createBooking, getMyBooking };

