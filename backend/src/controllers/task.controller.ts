import { NextFunction, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  toggleTaskStatus,
  updateTask
} from "../services/task.service";

export const createTaskController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await createTask(title, description || "", req.userId!);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const getTasksController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const status = req.query.status as string | undefined;
    const search = req.query.search as string | undefined;

    const result = await getTasks(req.userId!, page, limit, status, search);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getTaskController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const task = await getTaskById(id, req.userId!);

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTaskController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);
    const { title, description, status } = req.body;

    const task = await updateTask(id, req.userId!, {
      title,
      description,
      status
    });

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTaskController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    await deleteTask(id, req.userId!);

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const toggleTaskController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

    const task = await toggleTaskStatus(id, req.userId!);

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};