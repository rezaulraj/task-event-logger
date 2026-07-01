import { Types } from "mongoose";
import { TTaskStatus } from "../task/task.interface";

export interface IActivityLog {
  taskId: Types.ObjectId;
  activity: string;
  previousStatus: TTaskStatus;
  newStatus: TTaskStatus;
}