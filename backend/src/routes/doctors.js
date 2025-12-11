// src/routes/doctors.js
const express = require("express");
const router = express.Router();
const {
  getDoctors,
  getDoctorById,
} = require("../controllers/doctorsController");
const {
  bookAppointment,
  getBooking,
} = require("../controllers/bookingsController");

router.get("/", getDoctors);
router.get("/:id", getDoctorById);

// booking endpoint
router.post("/:id/book", bookAppointment);

// booking query
router.get("/booking/:id", getBooking);

module.exports = router;
