import {
  getTasksByUser,
  addTask,
  updateTaskStatus,
  deleteTask,
} from "../models/taskModel.js";

export const listTasks = async (req, res) => {
  const tasks = await getTasksByUser(req.user.id);
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const task = await addTask(req.user.id, req.body.text);
  res.status(201).json(task);
};

export const toggleTask = async (req, res) => {
  const task = await updateTaskStatus(req.params.id, req.body.done);
  res.json(task);
};

export const removeTask = async (req, res) => {
  await deleteTask(req.params.id);
  res.status(204).end();
};
