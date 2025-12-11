// src/services/appointmentService.js
const pool = require("./dbPool");

/**
 * Attempt to create an appointment atomically for a given doctor and slot_time.
 * - If enough capacity exists, allocation is incremented and appointment is CONFIRMED.
 * - Otherwise appointment is FAILED.
 *
 * Returns: { status: 'CONFIRMED'|'FAILED', bookingId: number|null, message: string }
 */
async function attemptAppointment({
  doctorId,
  slotTime, // JS Date or ISO string
  numSlots,
  patientName,
  patientContact,
}) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Lock the doctor row to read slot capacity safely
    const docRes = await client.query(
      `SELECT id, total_slots_per_slot FROM doctors WHERE id = $1 FOR UPDATE`,
      [doctorId]
    );
    if (docRes.rowCount === 0) {
      await client.query("ROLLBACK");
      return { status: "FAILED", bookingId: null, message: "Doctor not found" };
    }
    const doctor = docRes.rows[0];

    // Normalize slot_time to a timestamp (Postgres will accept ISO)
    const slotTimeIso = new Date(slotTime).toISOString();

    // Try to select allocation row for this doctor+slot_time and lock it
    let allocRes = await client.query(
      `SELECT id, allocated_count FROM appointment_allocations
       WHERE doctor_id = $1 AND slot_time = $2 FOR UPDATE`,
      [doctorId, slotTimeIso]
    );

    if (allocRes.rowCount === 0) {
      // create allocation row with 0 (locked by insertion)
      const insertAlloc = await client.query(
        `INSERT INTO appointment_allocations (doctor_id, slot_time, allocated_count)
         VALUES ($1, $2, 0)
         RETURNING id, allocated_count`,
        [doctorId, slotTimeIso]
      );
      allocRes = insertAlloc;
    }

    const allocation = allocRes.rows[0];
    const allocatedNow = allocation.allocated_count;
    const capacity = doctor.total_slots_per_slot;

    if (allocatedNow + numSlots <= capacity) {
      // Enough capacity -> create appointment as CONFIRMED and increment allocation
      const insertAppointment = await client.query(
        `INSERT INTO appointments (doctor_id, patient_name, patient_contact, slot_time, num_slots, status)
         VALUES ($1, $2, $3, $4, $5, 'CONFIRMED')
         RETURNING id`,
        [doctorId, patientName, patientContact, slotTimeIso, numSlots]
      );

      const bookingId = insertAppointment.rows[0].id;

      await client.query(
        `UPDATE appointment_allocations SET allocated_count = allocated_count + $1 WHERE id = $2`,
        [numSlots, allocation.id]
      );

      await client.query("COMMIT");
      return {
        status: "CONFIRMED",
        bookingId,
        message: `Booking confirmed (${numSlots} slot(s))`,
      };
    } else {
      // Not enough capacity -> create appointment as FAILED (or keep as PENDING per spec)
      const insertAppointment = await client.query(
        `INSERT INTO appointments (doctor_id, patient_name, patient_contact, slot_time, num_slots, status)
         VALUES ($1, $2, $3, $4, $5, 'FAILED')
         RETURNING id`,
        [doctorId, patientName, patientContact, slotTimeIso, numSlots]
      );
      const bookingId = insertAppointment.rows[0].id;
      await client.query("ROLLBACK"); // no changes to allocation
      return {
        status: "FAILED",
        bookingId,
        message: `Not enough slots available (${allocatedNow}/${capacity} already allocated)`,
      };
    }
  } catch (err) {
    try {
      await client.query("ROLLBACK");
    } catch (e) {
      // ignore
    }
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  attemptAppointment,
};
