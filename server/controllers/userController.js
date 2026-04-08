const { validationResult } = require("express-validator");

const User = require("../models/User");

async function getMe(req, res, next) {
  try {
    const user = await User.findById(req.user._id).select("-passwordHash");
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      throw new Error(errors.array().map((e) => e.msg).join(", "));
    }

    const { fullName, collegeHostel, roomNumber } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    user.fullName = fullName;
    user.collegeHostel = collegeHostel;
    user.roomNumber = roomNumber;
    await user.save();

    res.json({
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        collegeHostel: user.collegeHostel,
        roomNumber: user.roomNumber,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getMe, updateProfile };

