import sqlite3 from 'sqlite3';
import path from 'path';
const db = new sqlite3.Database(path.resolve('db/flights.db'));

db.run(`
  CREATE TABLE IF NOT EXISTS user_flight_selections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId TEXT NOT NULL,
    flightId TEXT NOT NULL,
    carrier TEXT,
    score REAL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;