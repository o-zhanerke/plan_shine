import { pool } from "../config/db.js";

export const getTasksByUser = async (userId) => {
  const result = await pool.query(
    `SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

export const addTask = async (userId, text) => {
  const result = await pool.query(
    `INSERT INTO tasks (user_id, text) VALUES ($1, $2) RETURNING *`,
    [userId, text]
  );
  return result.rows[0];
};

export const updateTaskStatus = async (taskId, done) => {
  const result = await pool.query(
    `UPDATE tasks SET done = $1 WHERE id = $2 RETURNING *`,
    [done, taskId]
  );
  return result.rows[0];
};

export const deleteTask = async (taskId) => {
  await pool.query(`DELETE FROM tasks WHERE id = $1`, [taskId]);
};
