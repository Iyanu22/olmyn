import { CodeEditorPanel, BrowserWindow } from "./primitives";

const stages = ["Learn", "Practice", "Build", "Publish"];

/**
 * "Learn by building real projects": code on one side, the rendered
 * result on the other, with a simple four-stage progress path beneath —
 * kept legible at small sizes rather than a dense literal screenshot.
 */
export default function TrainingVisual() {
  return (
    <div className="w-full max-w-md">
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        <CodeEditorPanel className="w-full" floatClassName="illo-float-slow" />
        <BrowserWindow className="w-full" floatClassName="illo-float-fast" style={{ animationDelay: "0.5s" }}>
          <div className="flex flex-col gap-1.5">
            <div className="h-2 w-3/4 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.8 }} />
            <div
              className="h-10 w-full rounded-md"
              style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 12%, white), color-mix(in srgb, var(--brand-cta) 22%, white))" }}
            />
            <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: "var(--brand-cta)" }} />
          </div>
        </BrowserWindow>
      </div>

      <ol className="card mt-4 flex items-center justify-between gap-2 px-4 py-3">
        {stages.map((stage, index) => (
          <li key={stage} className="flex flex-1 items-center gap-2 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                style={{ backgroundColor: "var(--brand-cta)" }}
              >
                {index + 1}
              </span>
              <span className="text-[11px] font-medium" style={{ color: "var(--brand-heading)" }}>
                {stage}
              </span>
            </div>
            {index < stages.length - 1 && (
              <span aria-hidden="true" className="h-0.5 flex-1" style={{ backgroundColor: "var(--border-default)" }} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
