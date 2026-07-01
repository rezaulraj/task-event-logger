import axiosInstance from "../api/axios";
import type { IApiResponse, ITask } from "../types/task";
import type { ICreateTaskPayload } from "../types/task";

const createTask = async (payload: ICreateTaskPayload): Promise<ITask> => {
  const res = await axiosInstance.post<IApiResponse<ITask>>("/tasks", payload);
  return res.data.data;
};

const getAllTasks = async (): Promise<ITask[]> => {
  const res = await axiosInstance.get<IApiResponse<ITask[]>>("/tasks");
  return res.data.data;
};

const toggleTaskStatus = async (id: string): Promise<ITask> => {
  const res = await axiosInstance.patch<IApiResponse<ITask>>(
    `/tasks/${id}/toggle-status`,
  );
  return res.data.data;
};

const deleteTask = async (id: string): Promise<ITask> => {
  const res = await axiosInstance.delete<IApiResponse<ITask>>(`/tasks/${id}`);
  return res.data.data;
};

export const taskService = {
  createTask,
  getAllTasks,
  toggleTaskStatus,
  deleteTask,
};
