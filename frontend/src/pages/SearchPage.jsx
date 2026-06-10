import EvidenceLookup from "../components/EvidenceLookup";

export default function SearchPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-bold text-slate-100">Search Evidence</div>
        <div className="muted mt-1 text-sm">
          Retrieve an existing evidence record and open the forensic-grade analysis report.
        </div>
      </div>

      <EvidenceLookup />
    </div>
  );
}

