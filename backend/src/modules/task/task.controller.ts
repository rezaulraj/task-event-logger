import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { TaskServices } from "./task.service";

const getParamId = (id: string | string[]): string => {
  return Array.isArray(id) ? id[0] : id;
};

const createTask = catchAsync(async (req, res) => {
  const result = await TaskServices.createTask(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Task created successfully",
    data: result,
  });
});

const getAllTasks = catchAsync(async (req, res) => {
  const result = await TaskServices.getAllTasks();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Tasks retrieved successfully",
    data: result,
  });
});

const getSingleTask = catchAsync(async (req, res) => {
  const id = getParamId(req.params.id);

  const result = await TaskServices.getSingleTask(id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Task retrieved successfully",
    data: result,
  });
});

const toggleTaskStatus = catchAsync(async (req, res) => {
  const id = getParamId(req.params.id);

  const result = await TaskServices.toggleTaskStatus(id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Task status updated successfully",
    data: result,
  });
});

const deleteTask = catchAsync(async (req, res) => {
  const id = getParamId(req.params.id);

  const result = await TaskServices.deleteTask(id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Task deleted successfully",
    data: result,
  });
});

export const TaskControllers = {
  createTask,
  getAllTasks,
  getSingleTask,
  toggleTaskStatus,
  deleteTask,
};
