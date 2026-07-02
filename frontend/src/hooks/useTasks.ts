import { useCallback, useEffect, useState } from "react";
import { taskService } from "../services/task.service";
import type { ICreateTaskPayload, ITask } from "../types/task";

export const useTasks = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleError = (unknownError: unknown, fallback: string) => {
    if (unknownError instanceof Error) {
      setError(unknownError.message);
    } else {
      setError(fallback);
    }
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (error) {
      handleError(error, "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (payload: ICreateTaskPayload) => {
    setError("");

    try {
      await taskService.createTask(payload);
      await fetchTasks();
    } catch (error) {
      handleError(error, "Failed to create task");
    }
  };

  const toggleTaskStatus = async (id: string) => {
    setActionLoadingId(id);
    setError("");

    try {
      await taskService.toggleTaskStatus(id);
      await fetchTasks();
    } catch (error) {
      handleError(error, "Failed to update task status");
    } finally {
      setActionLoadingId(null);
    }
  };

  const deleteTask = async (id: string) => {
    setActionLoadingId(id);
    setError("");

    try {
      await taskService.deleteTask(id);
      await fetchTasks();
    } catch (error) {
      handleError(error, "Failed to delete task");
    } finally {
      setActionLoadingId(null);
    }
  };

  useEffect(() => {
    queueMicrotask(() => {
      void fetchTasks();
    });
  }, [fetchTasks]);

  return {
    tasks,
    loading,
    error,
    actionLoadingId,
    clearError: () => setError(""),
    fetchTasks,
    createTask,
    toggleTaskStatus,
    deleteTask,
  };
};
