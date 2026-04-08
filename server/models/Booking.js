const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    eventId: { type: String, required: true, trim: true },
    seatNumber: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Enforce seat uniqueness per event, first-come-first-served.
bookingSchema.index({ eventId: 1, seatNumber: 1 }, { unique: true });

// Optional: prevent duplicate booking for same user+event.
bookingSchema.index({ userId: 1, eventId: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);

