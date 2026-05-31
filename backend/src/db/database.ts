import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'users.db');
const db = new Database(dbPath);

export const initializeDatabase = () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `;

  db.exec(createTableQuery);

  const count = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };

  if (count.count === 0) {
    const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
    insert.run('Alice Martin', 'alice@example.com');
    insert.run('Bob Dupont', 'bob@example.com');
    insert.run('Claire Bernard', 'claire@example.com');
    console.log('Database initialized with sample data');
  }
};

export default db;
