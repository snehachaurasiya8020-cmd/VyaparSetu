const path = require("path");
const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const dataDir = path.join(__dirname, "data");
const fs = require("fs");
fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "vyaparsetu.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS app_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    state_json TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: "sqlite" });
});

app.get("/api/state", (_req, res) => {
  const row = db.prepare("SELECT state_json FROM app_state WHERE id = 1").get();
  res.json(row ? JSON.parse(row.state_json) : null);
});

app.put("/api/state", (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ error: "State must be a JSON object." });
  }

  db.prepare(`
    INSERT INTO app_state (id, state_json, updated_at)
    VALUES (1, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET
      state_json = excluded.state_json,
      updated_at = CURRENT_TIMESTAMP
  `).run(JSON.stringify(req.body));

  res.json({ saved: true });
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`VyaparSetu running at http://localhost:${PORT}`);
});
