const LoadingSpinner = ({ text = "Loading..." }: { text?: string }) => {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl bg-yellow-50 p-8 text-slate-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
};

export default LoadingSpinner;
