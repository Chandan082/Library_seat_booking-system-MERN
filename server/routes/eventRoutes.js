const express = require("express");

const { listEvents } = require("../controllers/eventController");

const router = express.Router();

// Public: events list can be viewed without login (frontend can still require auth if desired).
router.get("/", listEvents);

module.exports = router;

