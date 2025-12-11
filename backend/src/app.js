// src/app.js
const express = require("express");
const cors = require("cors");

const adminDoctorsRouter = require("./routes/adminDoctors");
const doctorsRouter = require("./routes/doctors");

const app = express();
app.use(cors());
app.use(express.json());

// health endpoint
app.get("/health", (req, res) =>
  res.json({ ok: true, ts: new Date().toISOString() })
);

// Mount API routers
app.use("/api/admin/doctors", adminDoctorsRouter);
app.use("/api/doctors", doctorsRouter);

module.exports = app;
