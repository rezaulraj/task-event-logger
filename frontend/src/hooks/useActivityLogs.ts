import { useCallback, useEffect, useState } from "react";
import { activityLogService } from "../services/activity.service";
import type { IActivityLog } from "../types/activityLog";

export const useActivityLogs = () => {
  const [logs, setLogs] = useState<IActivityLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await activityLogService.getAllActivityLogs();
      setLogs(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load logs");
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
    error,
    clearError: () => setError(""),
    fetchLogs,
  };
};
