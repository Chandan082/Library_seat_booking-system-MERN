const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const User = require("../models/User");

dotenv.config();

async function main() {
  const email = process.argv[2];
  const password = process.argv[3];

  if (!email || !password) {
    // eslint-disable-next-line no-console
    console.log("Usage: node scripts/createAdmin.js <email> <password>");
    process.exit(1);
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in .env");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    existing.role = "admin";
    await existing.save();
    // eslint-disable-next-line no-console
    console.log(`Updated existing user to admin: ${existing.email}`);
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    email: email.toLowerCase().trim(),
    passwordHash,
    role: "admin",
    fullName: "Admin",
    collegeHostel: "Admin",
    roomNumber: "Admin",
  });

  // eslint-disable-next-line no-console
  console.log(`Created admin user: ${user.email}`);
  process.exit(0);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

