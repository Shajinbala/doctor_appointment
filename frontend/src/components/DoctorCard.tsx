// src/components/DoctorCard.tsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Avatar,
  Button,
  Box,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

type Props = {
  id: number;
  name: string;
  speciality?: string;
  total: number;
  allocated: number;
};

const DoctorCard: React.FC<Props> = ({
  id,
  name,
  speciality,
  total,
  allocated,
}) => {
  const available = Math.max(0, total - allocated);

  return (
    <Card sx={{ boxShadow: 1 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: "primary.main" }}>
            <MedicalServicesIcon />
          </Avatar>
          <Box>
            <Typography variant="h6">{name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {speciality || "—"}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }} alignItems="center">
          <Chip label={`Slots / timeslot: ${total}`} size="small" />
          <Chip
            label={`Allocated: ${allocated}`}
            size="small"
            color="secondary"
          />
          <Chip
            label={`Available: ${available}`}
            size="small"
            variant={available ? "filled" : "outlined"}
          />
        </Stack>

        <Box sx={{ mt: 2 }}>
          <Button
            component={RouterLink}
            to={`/booking/${id}`}
            variant="contained"
          >
            Book
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;
