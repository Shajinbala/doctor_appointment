// src/pages/DoctorsListPage.tsx
import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import axios from "axios";
import DoctorCard from "../components/DoctorCard";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

type Doctor = {
  id: number;
  name: string;
  speciality?: string;
  total_slots_per_slot: number;
  allocated_slots?: number | string | null;
};

const DoctorsListPage: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_BASE}/doctors`)
      .then((r) => setDoctors(r.data))
      .catch((e) => setError(e.message || "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Available Doctors
      </Typography>
      {error && <Typography color="error">{error}</Typography>}

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
        }}
      >
        {doctors.map((d) => (
          <DoctorCard
            key={d.id}
            id={d.id}
            name={d.name}
            speciality={d.speciality}
            total={d.total_slots_per_slot}
            allocated={Number(d.allocated_slots || 0)}
          />
        ))}
      </Box>
    </Box>
  );
};

export default DoctorsListPage;
