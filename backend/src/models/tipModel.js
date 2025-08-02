import { pool } from "../config/db.js";

export const getAllTips = async () => {
  const result = await pool.query(
    `SELECT * FROM tips ORDER BY created_at DESC`
  );
  return result.rows;
};
