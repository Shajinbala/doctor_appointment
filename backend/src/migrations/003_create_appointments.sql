-- src/migrations/003_create_appointments.sql
CREATE TYPE appointment_status AS ENUM ('PENDING', 'CONFIRMED', 'FAILED');

CREATE TABLE IF NOT EXISTS appointments (
  id SERIAL PRIMARY KEY,
  doctor_id INT NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  patient_name TEXT NOT NULL,
  patient_contact TEXT,
  slot_time TIMESTAMP WITH TIME ZONE NOT NULL,
  num_slots INT NOT NULL DEFAULT 1,
  status appointment_status NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
