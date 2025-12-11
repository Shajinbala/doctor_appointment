// src/tests/concurrencyTest.js
// Simple parallel booking tester for Doctor Appointment system
// Usage: node src/tests/concurrencyTest.js
// Edit REQUESTS and DOCTOR_ID / SLOT_TIME as needed.

const axios = require("axios");

const API_BASE = process.env.API_BASE || "http://localhost:4000/api";
const DOCTOR_ID = Number(process.env.DOCTOR_ID || 1);
const SLOT_TIME = process.env.SLOT_TIME || "2025-12-20T09:00:00Z";

// Number of parallel requests to send (set higher than capacity to test)
const REQUESTS = Number(process.env.REQUESTS || 100);

async function singleBooking(i) {
  try {
    const resp = await axios.post(
      `${API_BASE}/doctors/${DOCTOR_ID}/book`,
      {
        user_name: `TestUser-${i}`,
        user_contact: `000${i}`,
        num_slots: 1,
        slot_time: SLOT_TIME,
      },
      { timeout: 10000 }
    );
    return { ok: true, data: resp.data };
  } catch (err) {
    if (err.response && err.response.data) {
      return { ok: false, data: err.response.data };
    }
    return { ok: false, data: { error: err.message } };
  }
}

async function main() {
  console.log(
    `🚀 Sending ${REQUESTS} parallel booking requests to doctor ${DOCTOR_ID} for slot ${SLOT_TIME}`
  );
  const promises = [];
  for (let i = 0; i < REQUESTS; i++) promises.push(singleBooking(i + 1));
  const results = await Promise.all(promises);

  let confirmed = 0;
  let failed = 0;
  const details = { confirmedIds: [], failedIds: [] };

  for (const r of results) {
    if (r.ok && r.data && r.data.status === "CONFIRMED") {
      confirmed++;
      if (r.data.bookingId) details.confirmedIds.push(r.data.bookingId);
    } else {
      failed++;
      // collect basic info if present
      const id = r.data && (r.data.bookingId || r.data.id || null);
      details.failedIds.push(id);
    }
  }

  console.log("\n===== TEST RESULTS =====");
  console.log(`Total requests : ${REQUESTS}`);
  console.log(`Confirmed       : ${confirmed}`);
  console.log(`Failed          : ${failed}`);
  console.log("========================\n");

  console.log(
    "Sample confirmed booking IDs (first 10):",
    details.confirmedIds.slice(0, 10)
  );
  process.exit(0);
}

main().catch((e) => {
  console.error("Test script error:", e);
  process.exit(1);
});
