const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    seatNumber: { type: Number, required: true, min: 1, max: 100 },
    bookedAt: { type: Date, default: Date.now },
    // Snapshot of profile info at booking time for admin list convenience.
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    collegeHostel: { type: String, required: true },
    roomNumber: { type: String, required: true },
  },
  { timestamps: true }
);

// Enforce one booking per user and one user per seat.
bookingSchema.index({ user: 1 }, { unique: true });
bookingSchema.index({ seatNumber: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);

