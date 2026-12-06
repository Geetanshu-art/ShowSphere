const express = require("express");
const router = express.Router();

const {
  createExperienceBooking,
  getExperienceBookings,
  cancelExperienceBooking
} = require("../controllers/experienceBookingController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createExperienceBooking);

router.get("/", protect, getExperienceBookings);

router.put("/:id/cancel", protect, cancelExperienceBooking);

module.exports = router;    