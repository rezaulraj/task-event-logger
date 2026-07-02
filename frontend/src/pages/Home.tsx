import ActivityFeed from "../components/ActivityFeed";
import ErrorToast from "../components/ErrorToast";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useActivityLogs } from "../hooks/useActivityLogs";
import { useTasks } from "../hooks/useTasks";

const Home = () => {
  const {
    tasks,
    loading: tasksLoading,
    error: taskError,
    actionLoadingId,
    clearError: clearTaskError,
    createTask,
    toggleTaskStatus,
    deleteTask,
  } = useTasks();

  const {
    logs,
    loading: logsLoading,
    error: logError,
    clearError: clearLogError,
    fetchLogs,
  } = useActivityLogs();

  const handleCreateTask = async (payload: {
    title: string;
    description: string;
  }) => {
    await createTask(payload);
  };

  const handleToggleStatus = async (id: string) => {
    await toggleTaskStatus(id);
    await fetchLogs();
  };

  const handleDeleteTask = async (id: string) => {
    await deleteTask(id);
    await fetchLogs();
  };

  return (
    <main className="min-h-screen bg-[#fffef7] px-3 py-6 text-slate-900 sm:px-4 sm:py-10">
      <ErrorToast message={taskError} onClose={clearTaskError} />
      <ErrorToast message={logError} onClose={clearLogError} />

      <section className="mx-auto max-w-6xl">
        <div className="mb-6 rounded-[24px] border border-yellow-200 bg-white p-5 shadow-sm sm:mb-8 sm:rounded-[28px] sm:p-8">
          <p className="mb-3 inline-flex rounded-full bg-yellow-100 px-4 py-1 text-xs font-semibold text-yellow-700 sm:text-sm">
            MERN Task Logger
          </p>

          <h1 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Task Event Logger
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Track your active tasks and automatically log every status change
            with a clean live activity feed.
          </p>
        </div>

        <section className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-6">
          <div className="rounded-[24px] border border-yellow-200 bg-white p-4 shadow-sm sm:rounded-[28px] sm:p-5">
            <TaskForm onCreateTask={handleCreateTask} />

            <TaskList
              tasks={tasks}
              loading={tasksLoading}
              actionLoadingId={actionLoadingId}
              onToggle={handleToggleStatus}
              onDelete={handleDeleteTask}
            />
          </div>

          <ActivityFeed logs={logs} loading={logsLoading} />
        </section>
      </section>
    </main>
  );
};

export default Home;
