import { ReactNode } from "react";

/**
 * Shared "device frame" building blocks for Olmyn's illustration system.
 * All illustrations compose these so radius, shadow, border and colour
 * treatment stay consistent across the hero, pillars, About collage,
 * training visual and project thumbnails. Every primitive is decorative
 * by default (aria-hidden) — real informative text lives in surrounding
 * HTML, never baked into the graphic.
 */

const FRAME_SHADOW = "0 20px 45px -18px rgba(0, 27, 83, 0.35)";
const SOFT_SHADOW = "0 10px 24px -12px rgba(0, 27, 83, 0.22)";

type FrameProps = {
  children?: ReactNode;
  className?: string;
  floatClassName?: string;
  style?: React.CSSProperties;
};

/** Desktop browser chrome: traffic-light dots + address bar, then a content slot. */
export function BrowserWindow({ children, className = "", floatClassName = "", style }: FrameProps) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[14px] border bg-white ${floatClassName} ${className}`}
      style={{ borderColor: "var(--border-default)", boxShadow: FRAME_SHADOW, ...style }}
    >
      <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-section)" }}>
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#E8AF3B" }} />
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#D9714E" }} />
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#4CAF7D" }} />
        <span className="ml-2 h-3 flex-1 max-w-[140px] rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

/** Narrow phone frame with a small notch, content slot below. */
export function MobileFrame({ children, className = "", floatClassName = "", style }: FrameProps) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[18px] border bg-white ${floatClassName} ${className}`}
      style={{ borderColor: "var(--border-default)", boxShadow: FRAME_SHADOW, ...style }}
    >
      <div className="flex items-center justify-center border-b py-1.5" style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-section)" }}>
        <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
      </div>
      <div className="p-2.5">{children}</div>
    </div>
  );
}

/** Code-editor panel: a tab bar + rows of syntax-coloured "code" bars. */
export function CodeEditorPanel({ className = "", floatClassName = "", style }: FrameProps) {
  const lines: { w: string; color: string }[] = [
    { w: "38%", color: "var(--brand-cta)" },
    { w: "62%", color: "var(--text-secondary)" },
    { w: "48%", color: "#4CAF7D" },
    { w: "70%", color: "var(--text-secondary)" },
    { w: "30%", color: "var(--brand-cta)" },
  ];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[14px] border ${floatClassName} ${className}`}
      style={{ borderColor: "var(--border-default)", backgroundColor: "var(--brand-heading)", boxShadow: FRAME_SHADOW, ...style }}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-1 rounded bg-white/10 px-2 py-0.5 text-[9px] font-medium tracking-wide text-white/70">
          app.tsx
        </span>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {lines.map((line, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-[8px] font-medium text-white/25">{i + 1}</span>
            <span className="h-2 rounded-full" style={{ width: line.w, backgroundColor: line.color, opacity: 0.85 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Creative-design canvas: colour swatches + a mini flyer layout. */
export function DesignCanvasPanel({ className = "", floatClassName = "", style }: FrameProps) {
  const swatches = ["var(--brand-cta)", "var(--brand-heading)", "#E8AF3B", "#4CAF7D"];

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-[14px] border bg-white ${floatClassName} ${className}`}
      style={{ borderColor: "var(--border-default)", boxShadow: FRAME_SHADOW, ...style }}
    >
      <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-section)" }}>
        {swatches.map((color) => (
          <span key={color} className="h-3 w-3 rounded-full border border-white" style={{ backgroundColor: color }} />
        ))}
        <span className="ml-auto h-2 w-10 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
      </div>
      <div className="flex flex-col gap-2 p-3">
        <div className="h-3 w-2/3 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.85 }} />
        <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: "var(--text-secondary)", opacity: 0.5 }} />
        <div className="mt-1 h-10 w-full rounded-md" style={{ background: "linear-gradient(135deg, var(--brand-cta), #E8AF3B)" }} />
      </div>
    </div>
  );
}

/** Small brand-coloured pill label, e.g. "Learn" / "Build" / "Design". */
export function FloatingBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${className}`}
      style={{ backgroundColor: "var(--color-white)", borderColor: "var(--border-default)", color: "var(--brand-heading)", boxShadow: SOFT_SHADOW }}
    >
      {children}
    </span>
  );
}

/** Dotted connector line between two illustration panels (purely decorative). */
export function ConnectorDots({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 100 4" preserveAspectRatio="none">
      <line x1="0" y1="2" x2="100" y2="2" stroke="var(--border-default)" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
    </svg>
  );
}

export const illustrationShadow = { frame: FRAME_SHADOW, soft: SOFT_SHADOW };
