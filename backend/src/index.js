// src/index.js
require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(
    `🚀 Doctor Appointment backend listening on http://localhost:${PORT} (env PORT=${PORT})`
  );
});
