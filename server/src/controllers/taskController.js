import mongoose from "mongoose";

import Task from "../models/Task.js";
import { AppError } from "../utils/appError.js";

const allowedPriorities = ["Low", "Medium", "High"];
const allowedStatuses = ["Pending", "In Progress", "Completed"];

const validateTaskId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task ID", 400);
  }
};

const findOwnedTask = async (taskId, userId) => {
  validateTaskId(taskId);

  const task = await Task.findOne({ _id: taskId, user: userId });
  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

const validateTaskFields = ({ title, subject, dueDate, priority, status }) => {
  if (title !== undefined && (!title || !title.trim())) {
    throw new AppError("Task title is required", 400);
  }
  if (subject !== undefined && (!subject || !subject.trim())) {
    throw new AppError("Subject or category is required", 400);
  }
  if (dueDate !== undefined) {
    const date = new Date(dueDate);
    if (Number.isNaN(date.getTime())) {
      throw new AppError("Due date must be a valid date", 400);
    }
  }
  if (priority !== undefined && !allowedPriorities.includes(priority)) {
    throw new AppError("Priority must be Low, Medium, or High", 400);
  }
  if (status !== undefined && !allowedStatuses.includes(status)) {
    throw new AppError("Status must be Pending, In Progress, or Completed", 400);
  }
};

export const createTask = async (request, response, next) => {
  try {
    const { title, description, subject, priority, status, dueDate } = request.body;
    validateTaskFields({ title, subject, dueDate, priority, status });

    const task = await Task.create({
      title,
      description,
      subject,
      priority,
      status,
      dueDate,
      user: request.user._id,
    });

    response.status(201).json({
      success: true,
      message: "Task created successfully",
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (request, response, next) => {
  try {
    const { search, status, priority, subject, sort } = request.query;
    const filter = { user: request.user._id };

    if (search) {
      filter.title = { $regex: String(search).trim(), $options: "i" };
    }
    if (status) {
      if (!allowedStatuses.includes(status)) {
        throw new AppError("Invalid status filter", 400);
      }
      filter.status = status;
    }
    if (priority) {
      if (!allowedPriorities.includes(priority)) {
        throw new AppError("Invalid priority filter", 400);
      }
      filter.priority = priority;
    }
    if (subject) {
      filter.subject = String(subject).trim();
    }
    if (request.query.overdue === "true") {
      filter.dueDate = { $lt: new Date() };
      filter.status = { $ne: "Completed" };
    }

    const sortOptions = {
      dueDateAsc: { dueDate: 1 },
      dueDateDesc: { dueDate: -1 },
      createdAsc: { createdAt: 1 },
      createdDesc: { createdAt: -1 },
    };
    const sortQuery = sortOptions[sort] || sortOptions.createdDesc;

    const tasks = await Task.find(filter).sort(sortQuery);

    response.status(200).json({
      success: true,
      data: { tasks, count: tasks.length },
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (request, response, next) => {
  try {
    const task = await findOwnedTask(request.params.id, request.user._id);
    response.status(200).json({
      success: true,
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (request, response, next) => {
  try {
    const task = await findOwnedTask(request.params.id, request.user._id);
    const allowedFields = ["title", "description", "subject", "priority", "status", "dueDate"];
    const updates = {};

    for (const field of allowedFields) {
      if (request.body[field] !== undefined) {
        updates[field] = request.body[field];
      }
    }

    validateTaskFields(updates);

    Object.assign(task, updates);
    await task.save();

    response.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

export const updateTaskStatus = async (request, response, next) => {
  try {
    const { status } = request.body;

    if (!status || !allowedStatuses.includes(status)) {
      throw new AppError("Status must be Pending, In Progress, or Completed", 400);
    }

    const task = await findOwnedTask(request.params.id, request.user._id);
    task.status = status;
    await task.save();

    response.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: { task },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (request, response, next) => {
  try {
    const task = await findOwnedTask(request.params.id, request.user._id);
    await task.deleteOne();

    response.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
