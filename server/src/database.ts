import { DatabaseSync } from "node:sqlite";

export const database = new DatabaseSync("restaurant.db");

database.exec(`CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY,
  items TEXT NOT NULL,
  total INTEGER NOT NULL)`);
