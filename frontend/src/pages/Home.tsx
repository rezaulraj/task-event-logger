import ActivityFeed from "../components/ActivityFeed";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useActivityLogs } from "../hooks/useActivityLogs";
import { useTasks } from "../hooks/useTasks";

const Home = () => {
  const {
    tasks,
    loading: tasksLoading,
    createTask,
    toggleTaskStatus,
    deleteTask,
  } = useTasks();

  const { logs, loading: logsLoading, fetchLogs } = useActivityLogs();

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
    <main className="min-h-screen bg-[#fffef7] px-4 py-10 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-[28px] border border-yellow-200 bg-white p-8 shadow-sm">
          <p className="mb-3 inline-flex rounded-full bg-yellow-100 px-4 py-1 text-sm font-semibold text-yellow-700">
            Task Logger
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-5xl">
            Task Event Logger
          </h1>

          <p className="mt-3 max-w-2xl text-slate-500">
            Track your active tasks and automatically log every status change
            with a clean live activity feed.
          </p>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[28px] border border-yellow-200 bg-white p-5 shadow-sm">
            <TaskForm onCreateTask={handleCreateTask} />

            <TaskList
              tasks={tasks}
              loading={tasksLoading}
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
