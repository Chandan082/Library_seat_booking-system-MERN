const events = require("../data/events");

async function listEvents(_req, res, next) {
  try {
    res.json({ events });
  } catch (err) {
    next(err);
  }
}

module.exports = { listEvents };

