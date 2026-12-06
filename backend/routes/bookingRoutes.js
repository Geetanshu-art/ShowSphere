
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  getBookedSeats,
  cancelBooking
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

// Public route: Check available seats
router.get("/seats", getBookedSeats);

// Protected routes: Login required
router.post("/", protect, createBooking);
router.get("/", protect, getBookings);
router.put("/:id/cancel", protect, cancelBooking);

module.exports = router;
