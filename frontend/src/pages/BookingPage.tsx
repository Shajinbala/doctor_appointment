// src/pages/BookingPage.tsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  Divider,
  Chip,
  Snackbar,
} from "@mui/material";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const doctorId = Number(id);

  const [doctor, setDoctor] = useState<any | null>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [numSlots, setNumSlots] = useState<number>(1);
  const [slotTime, setSlotTime] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [snackOpen, setSnackOpen] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_BASE}/doctors/${doctorId}`)
      .then((r) => setDoctor(r.data))
      .catch(() => setDoctor(null));
  }, [doctorId]);

  const available = doctor
    ? doctor.total_slots_per_slot - Number(doctor.allocated_slots || 0)
    : 0;

  const submit = async () => {
    setError(null);
    setResult(null);

    if (!name.trim()) return setError("Please enter your name.");
    if (!slotTime) return setError("Select slot time.");
    if (numSlots <= 0) return setError("Choose at least 1 slot.");
    if (numSlots > Math.max(1, available))
      return setError(`Only ${available} slot(s) available.`);

    setLoading(true);
    try {
      const resp = await axios.post(`${API_BASE}/doctors/${doctorId}/book`, {
        user_name: name,
        user_contact: contact,
        num_slots: numSlots,
        slot_time: slotTime,
      });
      setResult(resp.data);
      setSnackOpen(true);
      const fresh = await axios.get(`${API_BASE}/doctors/${doctorId}`);
      setDoctor(fresh.data);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Button component={Link} to="/" sx={{ mb: 2 }}>
        ← Back to doctors
      </Button>

      <Card>
        <CardContent>
          <Typography variant="h4">{doctor?.name}</Typography>
          <Typography color="text.secondary">{doctor?.speciality}</Typography>

          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Chip
              label={`Slots / timeslot: ${doctor?.total_slots_per_slot ?? "—"}`}
            />
            <Chip
              label={`Allocated: ${doctor?.allocated_slots ?? 0}`}
              color="secondary"
            />
            <Chip
              label={`Available: ${available}`}
              variant={available ? "filled" : "outlined"}
            />
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Box component="form" noValidate autoComplete="off">
            <Stack spacing={2}>
              <TextField
                label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                required
              />
              <TextField
                label="Contact (phone or email)"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                fullWidth
              />
              <TextField
                label="Slot time (ISO e.g. 2025-12-20T09:00:00Z)"
                value={slotTime}
                onChange={(e) => setSlotTime(e.target.value)}
                fullWidth
              />
              <TextField
                label="Number of slots"
                type="number"
                inputProps={{ min: 1, max: Math.max(1, available) }}
                value={numSlots}
                onChange={(e) => setNumSlots(Number(e.target.value))}
                sx={{ width: 160 }}
              />

              {error && <Alert severity="error">{error}</Alert>}
              {result && (
                <Alert
                  severity={
                    result.status === "CONFIRMED" ? "success" : "warning"
                  }
                >
                  <strong>Status:</strong> {result.status}{" "}
                  {result.bookingId && (
                    <>
                      — <strong>ID:</strong> {result.bookingId}
                    </>
                  )}
                  <div>{result.message}</div>
                </Alert>
              )}

              <Stack direction="row" spacing={2}>
                <Button variant="contained" onClick={submit} disabled={loading}>
                  {loading ? "Booking…" : "Confirm Booking"}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setName("");
                    setContact("");
                    setNumSlots(1);
                    setSlotTime("");
                    setError(null);
                    setResult(null);
                  }}
                >
                  Reset
                </Button>
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        message={
          result?.status === "CONFIRMED"
            ? "Booking confirmed"
            : "Booking processed"
        }
      />
    </Box>
  );
};

export default BookingPage;
