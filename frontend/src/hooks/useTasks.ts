import { useCallback, useEffect, useState } from "react";
import { taskService } from "../services/task.service";
import type { ICreateTaskPayload, ITask } from "../types/task";

export const useTasks = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);

    try {
      const data = await taskService.getAllTasks();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (payload: ICreateTaskPayload) => {
    await taskService.createTask(payload);
    await fetchTasks();
  };

  const toggleTaskStatus = async (id: string) => {
    await taskService.toggleTaskStatus(id);
    await fetchTasks();
  };

  const deleteTask = async (id: string) => {
    await taskService.deleteTask(id);
    await fetchTasks();
  };

  useEffect(() => {
    queueMicrotask(() => {
      void fetchTasks();
    });
  }, [fetchTasks]);

  return {
    tasks,
    loading,
    fetchTasks,
    createTask,
    toggleTaskStatus,
    deleteTask,
  };
};
