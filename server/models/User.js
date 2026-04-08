const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    // Profile fields (filled after login)
    fullName: { type: String, default: "" },
    collegeHostel: { type: String, default: "" },
    roomNumber: { type: String, default: "" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

// Unique email (enforced at DB level).
userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);

