const mongoose = require("mongoose");

const experienceBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    userName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ["Event", "Play", "Sport", "Activity"],
      required: true
    },
    itemName: {
      type: String,
      required: true
    },
    showDate: {
      type: Date,
      required: true
    },
    showTime: {
      type: String,
      required: true
    },
    tickets: {
      type: Number,
      required: true,
      min: 1
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 1
    },
    status: {
      type: String,
      enum: ["Confirmed", "Cancelled"],
      default: "Confirmed"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ExperienceBooking",
  experienceBookingSchema
);