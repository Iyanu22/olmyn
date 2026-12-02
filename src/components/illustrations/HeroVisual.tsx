import { BrowserWindow, MobileFrame, FloatingBadge, illustrationShadow } from "./primitives";

/**
 * Conceptual hero illustration of the customer journey Olmyn sells:
 * a search result (customers discover the business), the business website
 * (they understand what it offers) and a WhatsApp-style chat on a phone
 * (they get in touch). Purely decorative — the real message is in the hero copy.
 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg" aria-hidden="true">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full blur-3xl"
        style={{ background: "radial-gradient(60% 60% at 50% 45%, rgba(0,105,223,0.22), transparent 70%)" }}
      />

      <div className="relative aspect-[6/5]">
        {/* Connector lines */}
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="30" y1="28" x2="40" y2="34" stroke="var(--hero-badge-border)" strokeWidth="0.6" strokeDasharray="1.5 3" />
          <line x1="72" y1="62" x2="78" y2="70" stroke="var(--hero-badge-border)" strokeWidth="0.6" strokeDasharray="1.5 3" />
        </svg>

        {/* Search result card: discover */}
        <div
          className="illo-float-fast absolute left-0 top-[4%] w-[46%] rounded-[14px] border bg-white p-3"
          style={{ borderColor: "var(--border-default)", boxShadow: illustrationShadow.frame }}
        >
          <div className="flex items-center gap-2 rounded-full border px-2.5 py-1.5" style={{ borderColor: "var(--border-default)" }}>
            <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0" fill="none" stroke="var(--text-secondary)" strokeWidth="2">
              <circle cx="7" cy="7" r="5" />
              <line x1="11" y1="11" x2="15" y2="15" />
            </svg>
            <span className="h-1.5 w-3/4 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            <span className="h-1.5 w-1/3 rounded-full" style={{ backgroundColor: "#4CAF7D", opacity: 0.7 }} />
            <span className="h-2.5 w-4/5 rounded-full" style={{ backgroundColor: "var(--brand-cta)" }} />
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#E8AF3B" }} />
              ))}
            </div>
            <span className="h-1.5 w-full rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
          </div>
        </div>

        {/* Business website: understand */}
        <BrowserWindow className="absolute right-[4%] top-[18%] w-[60%]" floatClassName="illo-float-slow">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-1/3 rounded-full" style={{ backgroundColor: "var(--brand-heading)", opacity: 0.85 }} />
              <div className="flex gap-1">
                <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
                <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
                <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
              </div>
            </div>
            <div
              className="mt-1 h-14 w-full rounded-lg"
              style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 12%, white), color-mix(in srgb, var(--brand-cta) 25%, white))" }}
            />
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 rounded-md" style={{ backgroundColor: "var(--bg-hover)" }} />
              ))}
            </div>
            <div className="mt-0.5 h-4 w-20 rounded-md" style={{ backgroundColor: "var(--brand-cta)" }} />
          </div>
        </BrowserWindow>

        {/* Phone with chat: contact */}
        <MobileFrame className="absolute bottom-0 left-[10%] w-[30%]" floatClassName="illo-float-fast" style={{ animationDelay: "0.6s" }}>
          <div className="flex flex-col gap-1.5">
            <div className="ml-auto h-4 w-4/5 rounded-lg rounded-br-sm" style={{ backgroundColor: "#DCF5E3" }} />
            <div className="h-4 w-3/4 rounded-lg rounded-bl-sm" style={{ backgroundColor: "var(--bg-section)" }} />
            <div className="ml-auto h-3 w-1/2 rounded-lg rounded-br-sm" style={{ backgroundColor: "#DCF5E3" }} />
            <div className="mt-1 flex items-center gap-1">
              <span className="h-3 flex-1 rounded-full" style={{ backgroundColor: "var(--border-default)" }} />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "#25D366" }} />
            </div>
          </div>
        </MobileFrame>

        {/* Labels */}
        <FloatingBadge className="absolute left-[4%] top-[42%]">Discover</FloatingBadge>
        <FloatingBadge className="absolute right-[0%] top-[6%]">Understand</FloatingBadge>
        <FloatingBadge className="absolute bottom-[8%] right-[18%]">Contact</FloatingBadge>
      </div>
    </div>
  );
}
