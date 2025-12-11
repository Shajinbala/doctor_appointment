// src/controllers/bookingsController.js
const { attemptAppointment } = require("../services/appointmentService");

async function bookAppointment(req, res) {
  const doctorId = Number(req.params.id);
  const { user_name, user_contact, num_slots, slot_time } = req.body;

  if (!user_name || !num_slots || !slot_time) {
    return res
      .status(400)
      .json({ error: "user_name, num_slots and slot_time required" });
  }

  try {
    const result = await attemptAppointment({
      doctorId,
      slotTime: slot_time,
      numSlots: Number(num_slots),
      patientName: user_name,
      patientContact: user_contact || null,
    });

    return res.json({
      status: result.status,
      bookingId: result.bookingId,
      message: result.message,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Booking failed" });
  }
}

async function getBooking(req, res) {
  const id = Number(req.params.id);
  try {
    const pool = require("../services/dbPool");
    const r = await pool.query(`SELECT * FROM appointments WHERE id = $1`, [
      id,
    ]);
    if (r.rowCount === 0)
      return res.status(404).json({ error: "Booking not found" });
    return res.json(r.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch booking" });
  }
}

module.exports = { bookAppointment, getBooking };
