export type TTaskStatus = "To Do" | "In Progress" | "Done";

export interface ITask {
  _id: string;
  title: string;
  description: string;
  status: TTaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateTaskPayload {
  title: string;
  description: string;
}

export interface IApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
