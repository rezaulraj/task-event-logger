import type { IActivityLog } from "../types/activityLog";

interface ActivityFeedProps {
  logs: IActivityLog[];
  loading: boolean;
}

const ActivityFeed = ({ logs, loading }: ActivityFeedProps) => {
  return (
    <aside className="rounded-[28px] border border-yellow-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-black">Live Activity</h2>
        <p className="text-sm text-slate-500">Latest actions appear first</p>
      </div>

      {loading ? (
        <p className="text-slate-500">Loading activity logs...</p>
      ) : !logs.length ? (
        <div className="rounded-3xl border border-dashed border-yellow-300 bg-yellow-50 p-6 text-center text-slate-500">
          No activity logs yet.
        </div>
      ) : (
        <div className="grid gap-3">
          {logs.map((log) => (
            <div
              key={log._id}
              className="rounded-3xl border border-yellow-200 bg-yellow-50 p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-sm font-bold leading-6 text-slate-800">
                {log.activity}
              </p>

              <small className="mt-2 block text-xs text-slate-500">
                {new Date(log.createdAt).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};

export default ActivityFeed;
