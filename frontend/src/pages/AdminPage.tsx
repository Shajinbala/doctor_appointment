// src/pages/AdminPage.tsx
import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
} from "@mui/material";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const AdminPage: React.FC = () => {
  const [name, setName] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [slots, setSlots] = useState<number>(5);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const create = async () => {
    setError(null);
    setMsg(null);
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    try {
      const r = await axios.post(`${API_BASE}/admin/doctors`, {
        name,
        speciality,
        total_slots_per_slot: slots,
      });
      setMsg(`Doctor created (id=${r.data.id})`);
      setName("");
      setSpeciality("");
      setSlots(5);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "Failed");
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin – Create Doctor
      </Typography>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <TextField
              label="Doctor name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Speciality"
              value={speciality}
              onChange={(e) => setSpeciality(e.target.value)}
              fullWidth
            />
            <TextField
              label="Slots per timeslot"
              type="number"
              value={slots}
              onChange={(e) => setSlots(Number(e.target.value))}
              sx={{ width: 220 }}
            />
            {error && <Alert severity="error">{error}</Alert>}
            {msg && <Alert severity="success">{msg}</Alert>}
            <Stack direction="row" spacing={2}>
              <Button variant="contained" onClick={create}>
                Create Doctor
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  setName("");
                  setSpeciality("");
                  setSlots(5);
                  setMsg(null);
                  setError(null);
                }}
              >
                Reset
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminPage;
