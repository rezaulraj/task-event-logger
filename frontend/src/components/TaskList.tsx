import type { ITask } from "../types/task";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: ITask[];
  loading: boolean;
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const TaskList = ({ tasks, loading, onToggle, onDelete }: TaskListProps) => {
  if (loading) {
    return <p className="text-slate-500">Loading tasks...</p>;
  }

  if (!tasks.length) {
    return (
      <div className="rounded-3xl border border-dashed border-yellow-300 bg-yellow-50 p-8 text-center text-slate-500">
        No tasks found.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
