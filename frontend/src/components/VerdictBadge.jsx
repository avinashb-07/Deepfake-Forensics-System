export default function VerdictBadge({ fake }) {
  const label = fake ? "FAKE" : "REAL";
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide",
        fake
          ? "border border-danger/35 bg-danger/15 text-danger"
          : "border border-success/35 bg-success/15 text-success",
      ].join(" ")}
      aria-label={`Verdict: ${label}`}
    >
      <span className={["h-2 w-2 rounded-full", fake ? "bg-danger" : "bg-success"].join(" ")} />
      {label}
    </span>
  );
}
