const ExperienceBooking = require("../models/ExperienceBooking");
const User = require("../models/User");

// Create experience booking
const createExperienceBooking = async (req, res) => {
  try {
    const {
      category,
      itemName,
      showDate,
      showTime,
      tickets,
      totalAmount
    } = req.body;

    if (
      !category ||
      !itemName ||
      !showDate ||
      !showTime ||
      !tickets ||
      !totalAmount
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details"
      });
    }

    const validCategories = ["Event", "Play", "Sport", "Activity"];

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking category"
      });
    }

    if (
      !Number.isInteger(Number(tickets)) ||
      Number(tickets) < 1 ||
      !Number.isFinite(Number(totalAmount)) ||
      Number(totalAmount) < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket quantity or amount"
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const booking = await ExperienceBooking.create({
      user: user._id,
      userName: user.name,
      category,
      itemName,
      showDate,
      showTime,
      tickets: Number(tickets),
      totalAmount: Number(totalAmount)
    });

    res.status(201).json({
      success: true,
      message: "Booking confirmed successfully",
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get logged-in user's experience bookings
const getExperienceBookings = async (req, res) => {
  try {
    const bookings = await ExperienceBooking.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Cancel experience booking
const cancelExperienceBooking = async (req, res) => {
  try {
    const booking = await ExperienceBooking.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled"
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createExperienceBooking,
  getExperienceBookings,
  cancelExperienceBooking
};