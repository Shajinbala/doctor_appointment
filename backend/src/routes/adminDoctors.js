// src/routes/adminDoctors.js
const express = require("express");
const router = express.Router();
const {
  createDoctor,
  listDoctors,
} = require("../controllers/adminDoctorsController");

router.post("/", createDoctor);
router.get("/", listDoctors);

module.exports = router;
