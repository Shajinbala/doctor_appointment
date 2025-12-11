// src/services/dbPool.js
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error(
    "ERROR: DATABASE_URL not set. Set it in .env (postgres://user:pass@host:port/db)"
  );
  process.exit(1);
}

const pool = new Pool({
  connectionString,
});

module.exports = pool;
