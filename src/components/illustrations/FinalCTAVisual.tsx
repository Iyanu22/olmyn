import { BrowserWindow, MobileFrame } from "./primitives";

/**
 * Small, restrained product preview for the final CTA — supports the
 * call to action without competing with it for attention.
 */
export default function FinalCTAVisual() {
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-[220px]" aria-hidden="true">
      <BrowserWindow className="absolute left-0 top-2 w-[80%] opacity-95">
        <div className="flex flex-col gap-1.5">
          <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.7 }} />
          <div
            className="h-8 w-full rounded-md"
            style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 12%, white), color-mix(in srgb, var(--brand-cta) 22%, white))" }}
          />
        </div>
      </BrowserWindow>
      <MobileFrame className="absolute bottom-0 right-0 w-[38%]">
        <div className="flex flex-col gap-1">
          <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
          <div className="h-6 w-full rounded-md" style={{ backgroundColor: "var(--bg-hover)" }} />
        </div>
      </MobileFrame>
    </div>
  );
}
