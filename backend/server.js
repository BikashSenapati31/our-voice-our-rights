import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());

// Connect to SQLite database
const db = new sqlite3.Database("./data.sqlite");

app.get("/", (req, res) => {
  res.send("✅ Our Voice, Our Rights API is running.");
});

// Endpoint to get all districts data
app.get("/api/districts", (req, res) => {
  db.all("SELECT * FROM performance ORDER BY year DESC", (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// Endpoint to get one district by name
app.get("/api/district/:name", (req, res) => {
  const district = req.params.name;
  db.all(
    "SELECT * FROM performance WHERE district = ? ORDER BY year DESC",
    [district],
    (err, rows) => {
      if (err) res.status(500).json({ error: err.message });
      else res.json(rows);
    }
  );
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
