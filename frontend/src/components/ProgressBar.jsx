export default function ProgressBar({ loading, label = "Analyzing evidence…" }) {
  if (!loading) return null;

  return (
    <div className="mt-5">
      <div className="text-xs font-semibold text-slate-300">{label}</div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-900/70 ring-1 ring-slate-800/70">
        <div className="h-full w-full animate-pulse rounded-full bg-accent" />
      </div>
    </div>
  );
}
