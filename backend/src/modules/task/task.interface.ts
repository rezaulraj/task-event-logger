import { taskStatus } from "./task.constant";

export type TTaskStatus = (typeof taskStatus)[number];

export interface ITask {
  title: string;
  description: string;
  status: TTaskStatus;
}
