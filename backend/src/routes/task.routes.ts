import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  createTaskController,
  deleteTaskController,
  getTaskController,
  getTasksController,
  toggleTaskController,
  updateTaskController
} from "../controllers/task.controller";

const router = Router();

router.use(authenticate);

router.get("/", getTasksController);
router.post("/", createTaskController);
router.get("/:id", getTaskController);
router.patch("/:id", updateTaskController);
router.delete("/:id", deleteTaskController);
router.patch("/:id/toggle", toggleTaskController);

export default router;