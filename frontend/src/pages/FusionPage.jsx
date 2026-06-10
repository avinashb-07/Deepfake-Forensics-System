import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { backend, backendBaseUrl } from "../api/api";
import VerdictBadge from "../components/VerdictBadge";
import ConfidenceMeter from "../components/ConfidenceMeter";
import { formatDateTime } from "../utils/format";

export default function FusionPage() {
  const { id } = useParams();
  const [fusion, setFusion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    backend
      .post(`/fusion/${id}`)
      .then((res) => {
        if (cancelled) return;
        setFusion(res.data);
      })
      .catch((e) => {
        if (cancelled) return;
        const message =
          e?.response?.data?.message ||
          e?.response?.data?.error ||
          e?.message ||
          "Fusion analysis failed.";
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

  if (loading) return <p className="muted text-center">Running fusion analysis…</p>;

  if (error) {
    return (
      <div className="card mx-auto max-w-3xl">
        <div className="card-body">
          <div className="text-lg font-bold text-slate-100">Fusion analysis failed</div>
          <div className="muted mt-2 text-sm">{error}</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="btn-outline" onClick={() => navigate(`/result/${id}`)}>
              Back to Evidence Result
            </button>
            <button className="btn" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const Modality = ({ label, used }) => (
    <div className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-950/40 px-4 py-3">
      <span className="text-sm font-semibold text-slate-200">{label}</span>
      <span
        className={[
          "rounded-full px-3 py-1 text-xs font-bold",
          used ? "bg-success/15 text-success border border-success/30" : "bg-slate-900/40 text-slate-300 border border-slate-800/70",
        ].join(" ")}
      >
        {used ? "Yes" : "No"}
      </span>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-2xl font-bold text-slate-100">Fusion Analysis Result</div>
          <div className="muted mt-1 text-sm">
            Final multi-modal decision (image/video/audio fusion) for forensic reporting.
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-outline" onClick={() => navigate(`/result/${id}`)}>
            Back to Evidence Result
          </button>
          <button className="btn-ghost" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <div className="flex items-center justify-between gap-3">
                <div className="text-lg font-bold text-slate-100">Final Verdict Card</div>
                <VerdictBadge fake={fusion.finalFake} />
              </div>
              <div className="muted mt-1 text-sm">
                Evidence ID: <span className="font-mono">{id}</span>
              </div>
            </div>
            <div className="card-body space-y-4">
              <ConfidenceMeter value={fusion.finalConfidence} />
              <div className="muted text-xs">
                Fused at: {formatDateTime(fusion?.fusedAt)}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">Explanation Panel</div>
              <div className="muted mt-1 text-sm">Textual reasoning of fusion decision</div>
            </div>
            <div className="card-body">
              <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 px-4 py-4 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
                {fusion.explanation || "—"}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">Modality Indicators</div>
              <div className="muted mt-1 text-sm">Signal sources included in fusion.</div>
            </div>
            <div className="card-body space-y-3">
              <Modality label="Image Used" used={!!fusion.imageUsed} />
              <Modality label="Video Used" used={!!fusion.videoUsed} />
              <Modality label="Audio Used" used={!!fusion.audioUsed} />
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="text-lg font-bold text-slate-100">Actions</div>
              <div className="muted mt-1 text-sm">Export and navigation.</div>
            </div>
            <div className="card-body space-y-3">
              <a
                className="btn w-full"
                href={`${backendBaseUrl}/report/${encodeURIComponent(id)}`}
              >
                Download Final Report (PDF)
              </a>
              <Link className="btn-outline w-full text-center" to={`/result/${id}`}>
                Back to Evidence Result
              </Link>
              <Link className="btn-ghost w-full text-center" to="/">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
