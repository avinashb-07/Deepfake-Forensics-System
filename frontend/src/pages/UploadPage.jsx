import { useRef, useState } from "react";
import { backend } from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const upload = async () => {
    if (!file) {
      setError("Please select a file to analyze.");
      return;
    }

    setError("");
    setLoading(true);
    const form = new FormData();
    form.append("file", file);

    try {
      const res = await backend.post("/evidence/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/result/${res.data.id}`);
    } catch (e) {
      const message =
        e?.response?.data?.message ||
        e?.response?.data?.error ||
        e?.message ||
        "Upload failed.";
      setError(String(message));
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <div className="text-2xl font-bold text-slate-100">Upload Evidence for Analysis</div>
        <div className="muted mt-1 text-sm">
          Submit a file to trigger AI deepfake detection and generate a forensic-grade report.
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div
            className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800/80 bg-slate-950/40 px-6 py-10 text-center hover:border-accent/45"
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const dropped = e.dataTransfer?.files?.[0];
              if (dropped) {
                setFile(dropped);
                setError("");
              }
            }}
          >
            <div className="pill">Drag & drop evidence file</div>
            <div className="mt-3 text-sm font-semibold text-slate-100">
              {file ? file.name : "or browse to select a file"}
            </div>
            <div className="muted mt-2 text-xs">
              Supported formats: JPG, PNG, MP4, WAV, MP3
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="btn-outline"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
              >
                Browse Files
              </button>
              <button type="button" className="btn" onClick={upload} disabled={loading}>
                Upload & Analyze
              </button>
            </div>

            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={(e) => {
                const selected = e.target.files?.[0];
                if (selected) {
                  setFile(selected);
                  setError("");
                }
              }}
            />
          </div>

          {error ? (
            <div className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-slate-100">
              <span className="font-semibold text-danger">Upload error:</span> {error}
            </div>
          ) : null}

          <ProgressBar loading={loading} label="Analyzing evidence…" />

          <div className="mt-6">
            <Link to="/" className="btn-ghost">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
