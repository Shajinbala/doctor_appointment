// src/controllers/doctorsController.js
const pool = require("../services/dbPool");

async function getDoctors(req, res) {
  try {
    const result = await pool.query(`
      SELECT d.*, COALESCE(a.allocated_count,0) AS allocated_slots
      FROM doctors d
      LEFT JOIN (
        SELECT doctor_id, SUM(allocated_count) as allocated_count
        FROM appointment_allocations
        GROUP BY doctor_id
      ) a ON a.doctor_id = d.id
      ORDER BY d.id
    `);
    return res.json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch doctors" });
  }
}

async function getDoctorById(req, res) {
  const id = Number(req.params.id);
  try {
    const d = await pool.query(`SELECT * FROM doctors WHERE id = $1`, [id]);
    if (d.rowCount === 0)
      return res.status(404).json({ error: "Doctor not found" });
    // aggregated allocation per doctor (all slots combined)
    const alloc = await pool.query(
      `SELECT SUM(allocated_count)::int AS allocated_slots FROM appointment_allocations WHERE doctor_id = $1`,
      [id]
    );
    const doctor = d.rows[0];
    doctor.allocated_slots = alloc.rows[0].allocated_slots || 0;
    return res.json(doctor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch doctor" });
  }
}

module.exports = { getDoctors, getDoctorById };
