import { useCallback, useEffect, useState } from "react";
import { activityLogService } from "../services/activity.service";
import type { IActivityLog } from "../types/activityLog";

export const useActivityLogs = () => {
  const [logs, setLogs] = useState<IActivityLog[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchLogs = useCallback(async () => {
    setLoading(true);

    try {
      const data = await activityLogService.getAllActivityLogs();
      setLogs(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void fetchLogs();
    });
  }, [fetchLogs]);

  return {
    logs,
    loading,
    fetchLogs,
  };
};
