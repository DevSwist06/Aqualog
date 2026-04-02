import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "aqualog.db";

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function runMigrations(db: SQLite.SQLiteDatabase) {
  const [{ user_version: version }] = await db.getAllAsync<{ user_version: number }>(
    "PRAGMA user_version;"
  );

  if (version < 1) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS fish (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        added_date TEXT NOT NULL,
        notes TEXT
      );

      CREATE TABLE IF NOT EXISTS filter_components (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        interval_days INTEGER NOT NULL,
        last_replaced_date TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS water_changes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        volume_pct REAL,
        notes TEXT
      );

      CREATE TABLE IF NOT EXISTS water_cycle (
        singleton_id INTEGER PRIMARY KEY CHECK (singleton_id = 1),
        interval_days INTEGER NOT NULL,
        last_change_date TEXT
      );

      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        start_date TEXT NOT NULL,
        end_date TEXT,
        notes TEXT
      );

      INSERT OR IGNORE INTO water_cycle (singleton_id, interval_days, last_change_date)
      VALUES (1, 7, NULL);

      PRAGMA user_version = 1;
    `);
  }
}

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME).then(async (db) => {
      await runMigrations(db);
      return db;
    });
  }

  return databasePromise;
}
