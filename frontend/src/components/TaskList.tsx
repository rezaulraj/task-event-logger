import type { ITask } from "../types/task";
import EmptyState from "./EmptyState";
import LoadingSpinner from "./LoadingSpinner";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: ITask[];
  loading: boolean;
  actionLoadingId: string | null;
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const TaskList = ({
  tasks,
  loading,
  actionLoadingId,
  onToggle,
  onDelete,
}: TaskListProps) => {
  if (loading) {
    return <LoadingSpinner text="Loading tasks..." />;
  }

  if (!tasks.length) {
    return (
      <EmptyState
        title="No tasks yet"
        description="Create your first task and start tracking its progress."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          actionLoadingId={actionLoadingId}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
