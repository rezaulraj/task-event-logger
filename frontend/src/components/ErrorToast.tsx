interface ErrorToastProps {
  message: string;
  onClose: () => void;
}

const ErrorToast = ({ message, onClose }: ErrorToastProps) => {
  if (!message) return null;

  return (
    <div className="fixed right-4 top-4 z-50 max-w-sm rounded-2xl border border-red-200 bg-white p-4 shadow-xl">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600">
          !
        </div>

        <div className="flex-1">
          <h4 className="font-bold text-slate-900">Something went wrong</h4>
          <p className="mt-1 text-sm text-slate-500">{message}</p>
        </div>

        <button
          onClick={onClose}
          className="rounded-full px-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorToast;
