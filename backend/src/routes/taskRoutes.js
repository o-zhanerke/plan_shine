import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import {
  listTasks,
  createTask,
  toggleTask,
  removeTask,
} from "../controllers/taskController.js";

const router = new Router();
router.use(authenticate);

router.get("/", listTasks);
router.post("/", createTask);
router.patch("/:id", toggleTask);
router.delete("/:id", removeTask);

export default router;
