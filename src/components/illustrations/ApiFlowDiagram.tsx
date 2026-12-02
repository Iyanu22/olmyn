import { Smartphone, Server, Database } from "lucide-react";

const nodes = [
  { label: "Client", icon: Smartphone },
  { label: "Esusu API", icon: Server },
  { label: "PostgreSQL", icon: Database },
];

/**
 * Simplified request/response flow for a backend-only project with no
 * graphical interface to screenshot — an honest technical visual rather
 * than a fabricated dashboard.
 */
export default function ApiFlowDiagram() {
  return (
    <div
      className="flex items-center justify-between gap-2 rounded-[14px] border bg-white p-4 sm:gap-4 sm:p-6"
      style={{ borderColor: "var(--border-default)" }}
      aria-hidden="true"
    >
      {nodes.map(({ label, icon: Icon }, index) => (
        <div key={label} className="flex items-center gap-2 sm:gap-4">
          <div className="flex flex-col items-center gap-2">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl sm:h-14 sm:w-14"
              style={{ backgroundColor: "var(--bg-hover)" }}
            >
              <Icon size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} />
            </div>
            <span className="text-center text-[11px] font-medium sm:text-xs" style={{ color: "var(--brand-heading)" }}>
              {label}
            </span>
          </div>
          {index < nodes.length - 1 && (
            <svg width="32" height="12" viewBox="0 0 32 12" className="shrink-0 sm:w-12" aria-hidden="true">
              <line x1="0" y1="6" x2="26" y2="6" stroke="var(--border-default)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
              <path d="M22 2 L28 6 L22 10" fill="none" stroke="var(--brand-cta)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
