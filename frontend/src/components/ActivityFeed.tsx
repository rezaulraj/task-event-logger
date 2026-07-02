import type { IActivityLog } from "../types/activityLog";
import { formatTimeAgo } from "../utils/formatTime";
import EmptyState from "./EmptyState";
import LoadingSpinner from "./LoadingSpinner";

interface ActivityFeedProps {
  logs: IActivityLog[];
  loading: boolean;
}

const ActivityFeed = ({ logs, loading }: ActivityFeedProps) => {
  return (
    <aside className="rounded-[28px] border border-yellow-200 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-6">
      <div className="mb-5">
        <h2 className="text-2xl font-black">Live Activity</h2>
        <p className="text-sm text-slate-500">Latest actions appear first</p>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading activity logs..." />
      ) : !logs.length ? (
        <EmptyState
          title="No activity yet"
          description="Activity logs will appear here after you update task status."
        />
      ) : (
        <div className="grid max-h-[620px] gap-3 overflow-y-auto pr-1">
          {logs.map((log) => (
            <div
              key={log._id}
              className="rounded-3xl border border-yellow-200 bg-yellow-50 p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-sm font-bold leading-6 text-slate-800">
                {log.activity}
              </p>

              <small className="mt-2 block text-xs font-semibold text-slate-500">
                {formatTimeAgo(log.createdAt)}
              </small>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};

export default ActivityFeed;
