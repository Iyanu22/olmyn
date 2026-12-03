export type SampleProjectVisual =
  | "restaurant"
  | "school"
  | "bank"
  | "inventory"
  | "voting"
  | "ecommerce";

type ProjectTypeThumbnailProps = {
  type: SampleProjectVisual;
};

const frameStyle = {
  borderColor: "var(--border-default)",
  backgroundColor: "var(--bg-section)",
};

const barStyle = (color: string, opacity = 1) => ({ backgroundColor: color, opacity });

/**
 * Consistent, simplified interface mockup for each training "sample
 * project" type. These represent project categories learners build —
 * not real client work — so they stay abstract enough not to be
 * mistaken for an actual screenshot.
 */
export default function ProjectTypeThumbnail({ type }: ProjectTypeThumbnailProps) {
  return (
    <div
      aria-hidden="true"
      className="aspect-[16/10] w-full overflow-hidden rounded-[12px] border p-3"
      style={frameStyle}
    >
      {type === "restaurant" && (
        <div className="flex h-full flex-col gap-2">
          <div className="h-1/2 w-full rounded-md" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 18%, white), color-mix(in srgb, var(--brand-cta) 30%, white))" }} />
          <div className="flex flex-1 gap-2">
            <div className="flex-1 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
              <div className="h-1.5 w-3/4 rounded-full" style={barStyle("var(--brand-heading)", 0.6)} />
              <div className="mt-1 h-1.5 w-1/2 rounded-full" style={barStyle("var(--text-secondary)", 0.4)} />
            </div>
            <div className="flex flex-1 items-center justify-center rounded-md" style={{ backgroundColor: "var(--brand-cta)" }}>
              <span className="h-1.5 w-8 rounded-full bg-white/80" />
            </div>
          </div>
        </div>
      )}

      {type === "school" && (
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center gap-2 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
            <span className="h-5 w-5 shrink-0 rounded-full" style={{ backgroundColor: "var(--brand-cta)", opacity: 0.85 }} />
            <div className="flex-1">
              <div className="h-1.5 w-2/3 rounded-full" style={barStyle("var(--brand-heading)", 0.7)} />
            </div>
            <span className="relative h-5 w-5 rounded-full" style={{ background: "conic-gradient(var(--brand-cta) 75%, var(--border-default) 0)" }} />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
            {[0.8, 0.55, 0.65].map((w, i) => (
              <div key={i} className="h-1.5 rounded-full" style={{ width: `${w * 100}%`, ...barStyle("var(--border-default)") }} />
            ))}
          </div>
        </div>
      )}

      {type === "bank" && (
        <div className="flex h-full flex-col gap-2">
          <div className="rounded-md p-2" style={{ backgroundColor: "var(--brand-heading)" }}>
            <div className="h-1.5 w-1/3 rounded-full bg-white/30" />
            <div className="mt-1.5 h-3 w-1/2 rounded-full bg-white/80" />
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
            {[0.4, 0.7, 0.5, 0.9, 0.6].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h * 100}%`, backgroundColor: "var(--brand-cta)", opacity: 0.75 }} />
            ))}
          </div>
        </div>
      )}

      {type === "inventory" && (
        <div className="flex h-full flex-col gap-1.5 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
          <div className="flex items-center gap-2 border-b pb-1" style={{ borderColor: "var(--border-default)" }}>
            <div className="h-1.5 flex-[2] rounded-full" style={barStyle("var(--text-secondary)", 0.5)} />
            <div className="h-1.5 flex-1 rounded-full" style={barStyle("var(--text-secondary)", 0.5)} />
            <span className="h-3 w-8 shrink-0 rounded-full" style={{ backgroundColor: "var(--brand-cta)" }} />
          </div>
          {["#4CAF7D", "#E8AF3B", "var(--brand-cta)"].map((color, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
              <div className="h-1.5 flex-[2] rounded-full" style={barStyle("var(--border-default)")} />
              <div className="h-1.5 flex-1 rounded-full" style={barStyle("var(--border-default)")} />
            </div>
          ))}
        </div>
      )}

      {type === "voting" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
            <div className="h-1.5 w-4/5 rounded-full" style={barStyle("var(--brand-heading)", 0.7)} />
          </div>
          {[0.62, 0.38].map((w, i) => (
            <div key={i} className="flex items-center gap-2 rounded-md bg-white p-1.5" style={{ border: "1px solid var(--border-default)" }}>
              <span className="h-3 w-3 shrink-0 rounded-full border-2" style={{ borderColor: "var(--brand-cta)" }} />
              <div className="h-1.5 flex-1 rounded-full" style={{ width: `${w * 100}%`, ...barStyle("var(--border-default)") }} />
            </div>
          ))}
          <div className="mt-auto flex items-center justify-center rounded-md py-1" style={{ backgroundColor: "var(--brand-cta)" }}>
            <span className="h-1.5 w-10 rounded-full bg-white/80" />
          </div>
        </div>
      )}

      {type === "ecommerce" && (
        <div className="flex h-full flex-col gap-1.5">
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col justify-end rounded-md p-1" style={{ backgroundColor: "var(--bg-hover)" }}>
                <span className="h-1 w-1/2 rounded-full" style={barStyle("var(--brand-cta)", 0.8)} />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-semibold text-white" style={{ backgroundColor: "var(--brand-heading)" }}>
              3
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
