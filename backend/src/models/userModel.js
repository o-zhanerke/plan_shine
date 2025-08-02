import { pool } from "../config/db.js";

export const createUser = async ({ name, email, passwordHash, avatarUrl }) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, avatar_url)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, avatar_url`,
    [name, email, passwordHash, avatarUrl]
  );
  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};


export const findUserById = async (id) => {
  const result = await pool.query(
    `SELECT id, name, email, avatar_url, created_at
     FROM users
     WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

// Обновить поля профиля
export const updateUser = async ({ id, name, email, passwordHash, avatarUrl }) => {
  // Составим динамический SQL
  const sets = [];
  const values = [];
  let idx = 1;

  if (name !== undefined) {
    sets.push(`name = $${idx}`);
    values.push(name);
    idx++;
  }
  if (email !== undefined) {
    sets.push(`email = $${idx}`);
    values.push(email);
    idx++;
  }
  if (passwordHash !== undefined) {
    sets.push(`password_hash = $${idx}`);
    values.push(passwordHash);
    idx++;
  }
  if (avatarUrl !== undefined) {
    sets.push(`avatar_url = $${idx}`);
    values.push(avatarUrl);
    idx++;
  }

  if (sets.length === 0) {
    // Нечего обновлять
    return findUserById(id);
  }

  values.push(id);
  const sql = `
    UPDATE users
    SET ${sets.join(", ")}
    WHERE id = $${idx}
    RETURNING id, name, email, avatar_url, created_at
  `;
  const result = await pool.query(sql, values);
  return result.rows[0];
};
