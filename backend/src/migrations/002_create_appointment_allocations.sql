-- src/migrations/002_create_appointment_allocations.sql
-- Tracks allocated count per (doctor, slot_time)
CREATE TABLE IF NOT EXISTS appointment_allocations (
  id SERIAL PRIMARY KEY,
  doctor_id INT NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  slot_time TIMESTAMP WITH TIME ZONE NOT NULL,
  allocated_count INT NOT NULL DEFAULT 0,
  UNIQUE(doctor_id, slot_time)
);
