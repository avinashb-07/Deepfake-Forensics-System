import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EvidenceLookup({
  title = "Find Existing Evidence",
  description = "Enter an Evidence ID to view its forensic report.",
}) {
  const [evidenceId, setEvidenceId] = useState("");
  const navigate = useNavigate();

  const trimmed = useMemo(() => evidenceId.trim(), [evidenceId]);
  const canGo = trimmed.length > 0;

  const go = () => {
    if (!canGo) return;
    navigate(`/result/${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="text-lg font-bold text-slate-100">{title}</div>
        <div className="muted mt-1 text-sm">{description}</div>
      </div>
      <div className="card-body">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label className="mb-2 block text-xs font-semibold tracking-wide text-slate-300">
              Evidence ID
            </label>
            <input
              className="input"
              placeholder="e.g. 4b7b2e0f-8d0c-4c2b-a6f9-..."
              value={evidenceId}
              onChange={(e) => setEvidenceId(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") go();
              }}
              spellCheck={false}
            />
          </div>
          <div className="pt-0 sm:pt-6">
            <button className="btn w-full sm:w-auto" onClick={go} disabled={!canGo}>
              View Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

