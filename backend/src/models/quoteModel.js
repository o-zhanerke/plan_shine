import { pool } from "../config/db.js";

export const getAllQuotes = async () => {
  const result = await pool.query(
    `SELECT * FROM quotes ORDER BY created_at DESC`
  );
  return result.rows;
};

export const addQuote = async (userId, text) => {
  const result = await pool.query(
    `INSERT INTO quotes (user_id, text) VALUES ($1, $2) RETURNING *`,
    [userId, text]
  );
  return result.rows[0];
};
