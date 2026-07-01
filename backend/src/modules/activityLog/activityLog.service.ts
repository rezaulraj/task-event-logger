import { IActivityLog } from "./activityLog.interface";
import { ActivityLog } from "./activityLog.model";

const createActivityLog = async (payload: IActivityLog) => {
  const result = await ActivityLog.create(payload);
  return result;
};

const getAllActivityLogs = async () => {
  const result = await ActivityLog.find()
    .populate("taskId", "title description status")
    .sort({ createdAt: -1 });

  return result;
};

export const ActivityLogServices = {
  createActivityLog,
  getAllActivityLogs,
};
