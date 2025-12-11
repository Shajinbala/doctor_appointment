// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import DoctorsListPage from "./pages/DoctorsListPage";
import BookingPage from "./pages/BookingPage";
import AdminPage from "./pages/AdminPage";
import Header from "./components/Header";

const App: React.FC = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Doctor Appointment System
          </Typography>

          <Button color="inherit" component={Link} to="/">
            Doctors
          </Button>

          <Button color="inherit" component={Link} to="/admin">
            Admin
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<DoctorsListPage />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Container>

      <Box sx={{ mt: 4, textAlign: "center", color: "gray" }}>
        <Typography variant="caption">
          © {new Date().getFullYear()} Doctor Appointment Scheduler
        </Typography>
      </Box>
    </Router>
  );
};

export default App;
