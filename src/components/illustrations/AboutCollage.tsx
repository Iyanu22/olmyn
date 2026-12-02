import Image from "next/image";
import { BrowserWindow, CodeEditorPanel } from "./primitives";

/**
 * Documentary/portfolio-style collage for the About Olmyn section —
 * a genuine design sample plus simplified interface panels, arranged
 * like scattered reference cards rather than the hero's connected
 * conceptual composition.
 */
export default function AboutCollage() {
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-md">
      <BrowserWindow className="absolute left-[6%] top-[4%] w-[62%] -rotate-2">
        <div className="flex flex-col gap-1.5">
          <div className="h-2 w-1/2 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.8 }} />
          <div
            className="h-14 w-full rounded-md"
            style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 12%, white), color-mix(in srgb, var(--brand-cta) 22%, white))" }}
          />
          <div className="h-2 w-1/3 rounded-full" style={{ backgroundColor: "var(--brand-cta)" }} />
        </div>
      </BrowserWindow>

      <div
        className="absolute right-[2%] top-0 w-[34%] rotate-3 overflow-hidden rounded-[10px] border-2 border-white bg-white"
        style={{ boxShadow: "0 16px 34px -14px rgba(0,27,83,0.35)" }}
      >
        <Image
          src="/projects/Flyer.jpg"
          alt="PickUp Logistics promotional flyer, an original design by Olmyn Technologies"
          width={1264}
          height={1795}
          sizes="(min-width: 768px) 160px, 40vw"
          className="h-auto w-full"
        />
      </div>

      <CodeEditorPanel className="absolute bottom-[4%] left-[16%] w-[40%] rotate-2" />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[10%] flex w-[28%] -rotate-3 items-center gap-2 rounded-[10px] border bg-white p-2.5"
        style={{ borderColor: "var(--border-default)", boxShadow: "0 14px 30px -14px rgba(0,27,83,0.3)" }}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white" style={{ backgroundColor: "var(--brand-cta)" }}>
          O
        </span>
        <div className="flex flex-col gap-1">
          <span className="h-1.5 w-12 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.7 }} />
          <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: "var(--text-secondary)", opacity: 0.4 }} />
        </div>
      </div>
    </div>
  );
}
