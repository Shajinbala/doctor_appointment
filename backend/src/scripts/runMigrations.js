// src/scripts/runMigrations.js
/**
 * Simple SQL migration runner: executes all files in src/migrations in alphabetical order.
 * Usage:
 *   node -r dotenv/config src/scripts/runMigrations.js
 * (Or use npm script that preloads dotenv)
 */

const fs = require("fs");
const path = require("path");
const pool = require("../services/dbPool");

async function run() {
  const migrationsDir = path.join(__dirname, "..", "migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  console.log(`🚀 Running ${files.length} migration(s)...\n`);

  for (const file of files) {
    const fullPath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(fullPath, "utf8");
    console.log(`📄 Executing: ${file}`);
    try {
      await pool.query(sql);
      console.log(`✔ Completed: ${file}\n`);
    } catch (err) {
      console.error(`✖ Failed: ${file}`);
      console.error(err);
      process.exit(1);
    }
  }

  await pool.end();
  console.log("🎉 All migrations completed successfully!");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
