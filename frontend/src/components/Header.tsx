// src/components/Header.tsx
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { Link as RouterLink } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar sx={{ gap: 2 }}>
        <IconButton edge="start" color="inherit" size="large" aria-label="menu">
          <MenuIcon />
        </IconButton>

        <LocalHospitalIcon
          sx={{ display: { xs: "none", sm: "block" }, mr: 1 }}
        />
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            component={RouterLink}
            to="/"
            color="inherit"
            sx={{ textDecoration: "none", fontWeight: 700, fontSize: 20 }}
          >
            Health / Doctor Scheduler
          </Typography>
          <Typography
            variant="caption"
            color="inherit"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            Fast, reliable bookings — concurrency safe
          </Typography>
        </Box>

        <Button component={RouterLink} to="/" color="inherit">
          Doctors
        </Button>
        <Button component={RouterLink} to="/admin" color="inherit">
          Admin
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
