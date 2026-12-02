import { CheckCircle2 } from "lucide-react";
import { BrowserWindow, MobileFrame, DesignCanvasPanel } from "./primitives";

type PillarVisualProps = {
  type: "education" | "solutions" | "creative";
};

/**
 * Consistent-size mini illustration for each of the three "What We Do"
 * cards — same aspect ratio, radius and shadow language as the hero and
 * About visuals, just scaled down and simplified for a small card.
 */
export default function PillarVisual({ type }: PillarVisualProps) {
  if (type === "education") {
    return (
      <div className="relative aspect-[4/3] w-full" aria-hidden="true">
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-[14px] border"
          style={{ borderColor: "var(--border-default)", backgroundColor: "var(--brand-heading)", boxShadow: "0 14px 30px -14px rgba(0,27,83,0.35)" }}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-1 rounded bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/70">lesson.tsx</span>
          </div>
          <div className="flex flex-col gap-2 p-3">
            <div className="h-2 w-4/5 rounded-full bg-white/25" />
            <div className="h-2 w-3/5 rounded-full" style={{ backgroundColor: "var(--brand-cta)", opacity: 0.9 }} />
            <div className="h-2 w-2/3 rounded-full bg-white/15" />
          </div>
          <div className="mx-3 mb-3 flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-2">
            <div className="h-1.5 flex-1 rounded-full bg-white/15">
              <div className="h-1.5 w-2/3 rounded-full" style={{ backgroundColor: "#4CAF7D" }} />
            </div>
            <CheckCircle2 size={14} className="text-white/80" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "solutions") {
    return (
      <div className="relative aspect-[4/3] w-full" aria-hidden="true">
        <BrowserWindow className="absolute left-0 top-0 w-[78%]">
          <div className="flex flex-col gap-1.5">
            <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.8 }} />
            <div className="h-8 w-full rounded-md" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 12%, white), color-mix(in srgb, var(--brand-cta) 22%, white))" }} />
            <div className="h-2 w-1/3 rounded-full" style={{ backgroundColor: "var(--brand-cta)" }} />
          </div>
        </BrowserWindow>
        <MobileFrame className="absolute bottom-0 right-0 w-[36%]">
          <div className="flex flex-col gap-1">
            <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
            <div className="h-6 w-full rounded-md" style={{ backgroundColor: "var(--bg-hover)" }} />
          </div>
        </MobileFrame>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full" aria-hidden="true">
      <DesignCanvasPanel className="absolute inset-0 h-full w-full" />
    </div>
  );
}
