const Booking = require("../models/Booking");
const events = require("../data/events");
const { sendBookingConfirmation } = require("../services/notificationService");

function getEventOrThrow(eventId) {
  const event = events.find((e) => e.id === eventId);
  if (!event) {
    const err = new Error("Event not found");
    err.statusCode = 404;
    throw err;
  }
  return event;
}

async function getAvailability(req, res, next) {
  try {
    const eventId = String(req.query.eventId || "").trim();
    if (!eventId) {
      res.status(400);
      throw new Error("eventId query param is required");
    }

    const event = getEventOrThrow(eventId);

    const bookings = await Booking.find(
      { eventId: event.id },
      { seatNumber: 1, _id: 0 }
    ).lean();

    const bookedSeats = new Set(bookings.map((b) => b.seatNumber));
    const seats = Array.from({ length: event.availableSeats }, (_, i) => {
      const seatNumber = i + 1;
      return { seatNumber, available: !bookedSeats.has(seatNumber) };
    });

    res.json({
      eventId: event.id,
      totalSeats: event.availableSeats,
      bookedCount: bookings.length,
      full: bookings.length >= event.availableSeats,
      seats,
    });
  } catch (err) {
    if (err && err.statusCode) res.status(err.statusCode);
    next(err);
  }
}

async function createBooking(req, res, next) {
  try {
    const { eventId, seatNumber, price } = req.body;

    if (!eventId || typeof eventId !== "string") {
      res.status(400);
      throw new Error("eventId is required");
    }

    const event = getEventOrThrow(eventId);

    const seat = Number(seatNumber);
    if (!Number.isInteger(seat) || seat < 1 || seat > event.availableSeats) {
      res.status(400);
      throw new Error(`seatNumber must be an integer between 1 and ${event.availableSeats}`);
    }

    const ticketPrice = Number(price);
    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      res.status(400);
      throw new Error("price must be a valid number");
    }

    if (!event.priceOptions.includes(ticketPrice)) {
      res.status(400);
      throw new Error(`price must be one of: ${event.priceOptions.join(", ")}`);
    }

    try {
      const booking = await Booking.create({
        userId: req.user._id,
        eventId: event.id,
        seatNumber: seat,
        price: ticketPrice,
        timestamp: new Date(),
      });

      // Email (if configured) or simulated SMS/log.
      sendBookingConfirmation({
        toEmail: req.user.email,
        eventName: event.name,
        eventDate: event.date,
        seatNumber: seat,
        price: ticketPrice,
      }).catch(() => {
        // Don't fail booking if notification fails.
      });

      res.status(201).json({ booking });
    } catch (err) {
      if (err && err.code === 11000) {
        res.status(409);
        return next(new Error("Seat already booked for this event (or you already booked this event)."));
      }
      throw err;
    }
  } catch (err) {
    if (err && err.statusCode) res.status(err.statusCode);
    next(err);
  }
}

async function getAllBookings(_req, res, next) {
  try {
    const bookings = await Booking.find({}).sort({ timestamp: -1 }).lean();
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAvailability, createBooking, getAllBookings };

