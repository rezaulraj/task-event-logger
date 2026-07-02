import AppError from "../../utils/AppError";
import { getNextTaskStatus } from "../../utils/statusToggle";
import { ITask } from "./task.interface";
import { Task } from "./task.model";
import { ActivityLogServices } from "../activityLog/activityLog.service";

const createTask = async (payload: ITask) => {
  const result = await Task.create(payload);
  return result;
};

const getAllTasks = async () => {
  const result = await Task.find().sort({ createdAt: -1 });
  return result;
};

const getSingleTask = async (id: string) => {
  const result = await Task.findById(id);

  if (!result) {
    throw new AppError(404, "Task not found");
  }

  return result;
};

// update task status and create activity log
const toggleTaskStatus = async (id: string) => {
  const task = await Task.findById(id);

  if (!task) {
    throw new AppError(404, "Task not found");
  }

  const previousStatus = task.status;
  const newStatus = getNextTaskStatus(task.status);

  task.status = newStatus;
  await task.save();

  await ActivityLogServices.createActivityLog({
    taskId: task._id,
    activity: `Task "${task.title}" shifted from ${previousStatus} to ${newStatus}`,
    previousStatus,
    newStatus,
  });

  return task;
};

const deleteTask = async (id: string) => {
  const result = await Task.findByIdAndDelete(id);

  if (!result) {
    throw new AppError(404, "Task not found");
  }

  return result;
};

export const TaskServices = {
  createTask,
  getAllTasks,
  getSingleTask,
  toggleTaskStatus,
  deleteTask,
};
