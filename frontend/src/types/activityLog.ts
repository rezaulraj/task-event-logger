import type { ITask, TTaskStatus } from "./task";

export interface IActivityLog {
  _id: string;
  taskId: ITask;
  activity: string;
  previousStatus: TTaskStatus;
  newStatus: TTaskStatus;
  createdAt: string;
  updatedAt: string;
}
