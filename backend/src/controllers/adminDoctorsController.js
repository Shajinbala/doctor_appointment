// src/controllers/adminDoctorsController.js
const pool = require("../services/dbPool");

async function createDoctor(req, res) {
  const { name, speciality, total_slots_per_slot } = req.body;
  if (!name || !total_slots_per_slot) {
    return res
      .status(400)
      .json({ error: "name and total_slots_per_slot required" });
  }
  try {
    const result = await pool.query(
      `INSERT INTO doctors (name, speciality, total_slots_per_slot)
       VALUES ($1, $2, $3) RETURNING *`,
      [name, speciality || null, Number(total_slots_per_slot)]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create doctor" });
  }
}

async function listDoctors(req, res) {
  try {
    const result = await pool.query(`SELECT * FROM doctors ORDER BY id`);
    return res.json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch doctors" });
  }
}

module.exports = { createDoctor, listDoctors };
