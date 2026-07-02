import type { ITask } from "../types/task";

interface TaskCardProps {
  task: ITask;
  actionLoadingId: string | null;
  onToggle: (id: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const statusClass = {
  "To Do": "bg-orange-100 text-orange-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Done: "bg-green-100 text-green-700",
};

const TaskCard = ({
  task,
  actionLoadingId,
  onToggle,
  onDelete,
}: TaskCardProps) => {
  const isLoading = actionLoadingId === task._id;

  return (
    <div className="group rounded-3xl border border-yellow-200 bg-yellow-50 p-4 transition duration-300 hover:-translate-y-1 hover:border-yellow-300 hover:shadow-xl sm:p-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-black text-slate-900 sm:text-xl">
            {task.title}
          </h3>

          <p className="mt-2 break-words text-sm leading-6 text-slate-600">
            {task.description}
          </p>

          <span
            className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              statusClass[task.status]
            }`}
          >
            {task.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 md:flex md:min-w-32 md:flex-col">
          <button
            disabled={isLoading}
            onClick={() => onToggle(task._id)}
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-yellow-400 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Wait..." : "Toggle"}
          </button>

          <button
            disabled={isLoading}
            onClick={() => onDelete(task._id)}
            className="rounded-2xl bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
