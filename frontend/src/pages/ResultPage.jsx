import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { backend, backendBaseUrl } from "../api/api";
import VerdictBadge from "../components/VerdictBadge";
import ConfidenceMeter from "../components/ConfidenceMeter";
import { formatDateTime } from "../utils/format";

export default function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evidence, setEvidence] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [heatmapFailed, setHeatmapFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setHeatmapFailed(false);

    Promise.all([backend.get(`/evidence/${id}`), backend.get(`/analysis/${id}`)])
      .then(([evidenceRes, analysisRes]) => {
        if (cancelled) return;
        setEvidence(evidenceRes.data);
        const first = Array.isArray(analysisRes.data) ? analysisRes.data[0] : null;
        setAnalysis(first);
      })
      .catch((e) => {
        if (cancelled) return;
        const message =
          e?.response?.data?.message ||
          e?.response?.data?.error ||
          e?.message ||
          "Failed to load evidence.";
        setError(String(message));
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p className="muted text-center">Loading evidence report…</p>;

  if (error) {
    return (
      <div className="card mx-auto max-w-3xl">
        <div className="card-body">
          <div className="text-lg font-bold text-slate-100">Unable to load report</div>
          <div className="muted mt-2 text-sm">{error}</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="btn-outline" onClick={() => navigate("/search")}>
              Search Evidence
            </button>
            <button className="btn" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const heatmapUrl =
    analysis?.heatmapPath && !heatmapFailed
      ? `${backendBaseUrl}/heatmaps/${encodeURIComponent(analysis.heatmapPath)}`
      : null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-bold text-slate-100">Analysis Result</div>
          <div className="muted mt-1 text-sm">
            Evidence-specific AI analysis and forensic reporting details.
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-outline" onClick={() => navigate("/")}>
            Back to Home
          </button>
          <button className="btn" onClick={() => navigate(`/fusion/${id}`)}>
            Run Fusion Analysis
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <div className="flex items-center justify-between gap-3">
                <div className="text-lg font-bold text-slate-100">Evidence Summary</div>
                {analysis ? <VerdictBadge fake={analysis.fake} /> : null}
              </div>
              <div className="muted mt-1 text-sm">
                Evidence ID-based retrieval for forensic traceability.
              </div>
            </div>
            <div className="card-body space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold tracking-wide text-slate-300">
                    Evidence ID
                  </div>
                  <div className="mt-1 font-mono text-sm text-slate-100">{id}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-wide text-slate-300">
                    Upload timestamp
                  </div>
                  <div className="mt-1 text-sm text-slate-100">
                    {formatDateTime(evidence?.uploadedAt)}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <div className="text-xs font-semibold tracking-wide text-slate-300">
                    File name
                  </div>
                  <div className="mt-1 text-sm text-slate-100">
                    {evidence?.fileName || "—"}
                  </div>
                </div>
              </div>

              {analysis ? <ConfidenceMeter value={analysis.confidence} /> : null}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">AI forensic analysis summary</div>
              <div className="muted mt-1 text-sm">
                Interpretable explanation intended for investigative workflows.
              </div>
            </div>
            <div className="card-body">
              <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 px-4 py-4 text-sm leading-relaxed text-slate-100">
                {analysis?.message || "AI forensic analysis summary"}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">Heatmap Preview Panel</div>
              <div className="muted mt-1 text-sm">Forensic Heatmap</div>
            </div>
            <div className="card-body">
              <div className="overflow-hidden rounded-xl border border-slate-800/70 bg-slate-950/40">
                {heatmapUrl ? (
                  <img
                    src={heatmapUrl}
                    alt="Forensic Heatmap"
                    className="h-64 w-full object-cover"
                    onError={() => setHeatmapFailed(true)}
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900/40 to-slate-950 text-center">
                    <div>
                      <div className="pill">Forensic Heatmap</div>
                      <div className="muted mt-2 text-xs">
                        Preview unavailable (download PDF report for embedded heatmap).
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">Actions</div>
              <div className="muted mt-1 text-sm">Export and advanced analysis.</div>
            </div>
            <div className="card-body space-y-3">
              <a
                className="btn w-full"
                href={`${backendBaseUrl}/report/${encodeURIComponent(id)}`}
              >
                Download Forensic PDF Report
              </a>
              <button className="btn-outline w-full" onClick={() => navigate(`/fusion/${id}`)}>
                Run Fusion Analysis
              </button>
              <button className="btn-ghost w-full" onClick={() => navigate("/")}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
