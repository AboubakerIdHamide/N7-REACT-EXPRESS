import { User } from '../types/user';
import db from '../db/database';

export const getAll = (): User[] => {
  const stmt = db.prepare('SELECT * FROM users');
  const rows = stmt.all() as Array<{ id: number; name: string; email: string }>;
  return rows.map(row => ({
    id: String(row.id),
    name: row.name,
    email: row.email,
  }));
};

export const getById = (id: string): User | undefined => {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  const row = stmt.get(id) as { id: number; name: string; email: string } | undefined;
  if (!row) return undefined;
  return {
    id: String(row.id),
    name: row.name,
    email: row.email,
  };
};

export const create = (name: string, email: string): User => {
  const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
  const result = stmt.run(name, email);
  return {
    id: String(result.lastInsertRowid),
    name,
    email,
  };
};

export const update = (id: string, name?: string, email?: string): User | null => {
  const current = getById(id);
  if (!current) return null;

  const updatedName = name !== undefined ? name : current.name;
  const updatedEmail = email !== undefined ? email : current.email;

  const stmt = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?');
  stmt.run(updatedName, updatedEmail, id);

  return {
    id,
    name: updatedName,
    email: updatedEmail,
  };
};

export const remove = (id: string): boolean => {
  const stmt = db.prepare('DELETE FROM users WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
};
