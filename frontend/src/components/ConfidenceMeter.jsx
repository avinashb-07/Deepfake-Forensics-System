import { confidenceToPercent } from "../utils/format";

export default function ConfidenceMeter({ value }) {
  const pct = confidenceToPercent(value);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-200">Confidence</span>
        <span className="text-sm font-semibold text-slate-100 tabular-nums">
          {pct.toFixed(1)}%
        </span>
      </div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-900/70 ring-1 ring-slate-800/70">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-700 via-accent to-accent-200"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

