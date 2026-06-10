import { useNavigate } from "react-router-dom";
import EvidenceLookup from "../components/EvidenceLookup";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="card mx-auto max-w-3xl text-center">
        <div className="card-body px-6 py-10 sm:px-10">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-800/70 bg-slate-950/50 px-3 py-1 text-xs font-semibold text-slate-200">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Cybersecurity • Digital Forensics • AI Analysis
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            Deepfake Forensics System
          </h1>
          <p className="muted mx-auto mt-3 max-w-2xl text-base sm:text-lg">
            AI-powered image, video, and audio deepfake detection with forensic-grade reporting
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="btn w-full sm:w-auto" onClick={() => navigate("/upload")}>
              Upload New Evidence
            </button>
            <button className="btn-outline w-full sm:w-auto" onClick={() => navigate("/search")}>
              Search Evidence
            </button>
          </div>

          <div className="muted mt-4 text-xs">Supported formats: Image, Video, Audio</div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl">
        <EvidenceLookup
          title="Find Existing Evidence"
          description="Use an Evidence ID to open the analysis result and forensic report."
        />
      </div>
    </div>
  );
}
