import { TTaskStatus } from "../modules/task/task.interface";

export const getNextTaskStatus = (currentStatus: TTaskStatus): TTaskStatus => {
  if (currentStatus === "To Do") return "In Progress";
  if (currentStatus === "In Progress") return "Done";
  return "To Do";
};
