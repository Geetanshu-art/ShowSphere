
const Booking = require("../models/Booking");
const Movie = require("../models/Movie");
const User = require("../models/User");

// Create a new booking
const createBooking = async (req, res) => {
  try {
    const {
      movieId,
      showDate,
      showTime,
      seats,
      totalAmount
    } = req.body;

    if (
      !movieId ||
      !showDate ||
      !showTime ||
      !Array.isArray(seats) ||
      seats.length === 0 ||
      totalAmount == null
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details"
      });
    }

    if (new Set(seats).size !== seats.length) {
      return res.status(400).json({
        success: false,
        message: "Duplicate seats selected"
      });
    }

    const movieExists = await Movie.findById(movieId);

    if (!movieExists) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    const currentUser = await User.findById(req.user.id);

    if (!currentUser) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please login again."
      });
    }

    const existingBooking = await Booking.findOne({
      movie: movieId,
      showDate: new Date(showDate),
      showTime,
      seats: { $in: seats },
      status: "Confirmed"
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "One or more seats are already booked"
      });
    }

    const booking = await Booking.create({
      user: req.user.id,
      userName: currentUser.name,
      movie: movieId,
      showDate,
      showTime,
      seats,
      totalAmount
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get logged-in user's bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id
    })
      .populate("movie", "title language")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get booked seats
const getBookedSeats = async (req, res) => {
  try {
    const { movieId, showDate, showTime } = req.query;

    if (!movieId || !showDate || !showTime) {
      return res.status(400).json({
        success: false,
        message: "Movie, date and time are required"
      });
    }

    const bookings = await Booking.find({
      movie: movieId,
      showDate: new Date(showDate),
      showTime,
      status: "Confirmed"
    });

    const bookedSeats = bookings.flatMap(
      (booking) => booking.seats
    );

    res.status(200).json({
      success: true,
      bookedSeats
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Cancel only your own booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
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
  createBooking,
  getBookings,
  getBookedSeats,
  cancelBooking
};
