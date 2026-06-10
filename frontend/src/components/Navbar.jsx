import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    [
      "text-sm font-semibold transition-colors",
      isActive ? "text-accent" : "text-slate-200 hover:text-accent",
    ].join(" ");

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-baseline gap-3">
          <span className="text-lg font-bold tracking-wide text-slate-100">
            Deepfake Forensics System
          </span>
          <span className="hidden rounded-full border border-slate-800/70 bg-slate-950/50 px-2 py-0.5 text-[11px] font-semibold text-slate-300 sm:inline">
            Forensic-Grade AI
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/upload" className={navLinkClass}>
            Upload Evidence
          </NavLink>
          <NavLink to="/search" className={navLinkClass}>
            Search Evidence
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
