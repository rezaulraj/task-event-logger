import axiosInstance from "../api/axios";
import type { IActivityLog } from "../types/activityLog";
import type { IApiResponse } from "../types/task";

const getAllActivityLogs = async (): Promise<IActivityLog[]> => {
  const res =
    await axiosInstance.get<IApiResponse<IActivityLog[]>>("/activity-logs");

  return res.data.data;
};

export const activityLogService = {
  getAllActivityLogs,
};
