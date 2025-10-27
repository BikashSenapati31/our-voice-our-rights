import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./data.sqlite");

// Create the table fresh each time
db.serialize(() => {
  db.run("DROP TABLE IF EXISTS performance");
  db.run(`
    CREATE TABLE performance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      state TEXT,
      district TEXT,
      year INTEGER,
      households_worked INTEGER,
      total_persondays INTEGER,
      women_percent REAL
    )
  `);

  const stmt = db.prepare(
    "INSERT INTO performance (state, district, year, households_worked, total_persondays, women_percent) VALUES (?, ?, ?, ?, ?, ?)"
  );

  // Sample data for Odisha districts
  const sampleData = [
    ["Odisha", "Khordha", 2024, 24000, 180000, 48.2],
    ["Odisha", "Puri", 2024, 19500, 150000, 49.7],
    ["Odisha", "Cuttack", 2024, 22000, 165000, 47.9],
    ["Odisha", "Khordha", 2023, 21000, 160000, 47.3],
    ["Odisha", "Puri", 2023, 17500, 140000, 48.9],
    ["Odisha", "Cuttack", 2023, 19800, 155000, 46.5],
  ];

  for (const row of sampleData) stmt.run(row);
  stmt.finalize();

  console.log("✅ Sample MGNREGA data inserted into SQLite successfully.");
});

db.close();
