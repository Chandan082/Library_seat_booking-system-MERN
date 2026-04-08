const express = require("express");
const { body } = require("express-validator");

const { protect } = require("../middleware/authMiddleware");
const { getMe, updateProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/me", protect, getMe);

router.put(
  "/profile",
  protect,
  [
    body("fullName").trim().notEmpty().withMessage("Full name is required"),
    body("collegeHostel").trim().notEmpty().withMessage("College/Hostel is required"),
    body("roomNumber").trim().notEmpty().withMessage("Room number is required"),
  ],
  updateProfile
);

module.exports = router;

