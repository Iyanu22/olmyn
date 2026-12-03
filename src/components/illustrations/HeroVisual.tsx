import { Search } from "lucide-react";

const cardShadow = "0 20px 45px -18px rgba(0, 10, 40, 0.5)";

/**
 * The offer as a three-beat story: a parent searches, finds the school, and
 * messages it. Illustrative and decorative; the hero copy carries the message.
 */
export default function HeroVisual() {
  const step = (seconds: number) => ({ animationDelay: `${seconds}s` });

  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-sm select-none lg:mr-0">
      <div className="hero-fade-in rounded-2xl bg-white p-4" style={{ boxShadow: cardShadow, ...step(0.2) }}>
        <div
          className="flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm"
          style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}
        >
          <Search size={16} className="shrink-0" style={{ color: "var(--brand-cta)" }} />
          primary schools near me
        </div>
        <div className="hero-fade-in px-1 pt-4" style={step(0.8)}>
          <p className="text-lg font-medium" style={{ color: "var(--brand-cta)" }}>
            Your School, Lagos
          </p>
          <p className="mt-0.5 text-sm" style={{ color: "var(--text-secondary)" }}>
            Admission open. Fees, location and contact.
          </p>
        </div>
      </div>

      <div
        className="hero-fade-in ml-8 mt-4 rounded-2xl p-4 text-sm sm:ml-12"
        style={{ backgroundColor: "#EFE7DD", color: "var(--text-primary)", boxShadow: cardShadow, ...step(1.4) }}
      >
        <p className="w-fit max-w-[90%] rounded-xl rounded-tl-sm bg-white px-3.5 py-2.5">
          Hello, I found you on Google. Is admission still open?
        </p>
        <p
          className="hero-fade-in ml-auto mt-2 w-fit max-w-[90%] rounded-xl rounded-tr-sm px-3.5 py-2.5"
          style={{ backgroundColor: "#D9FDD3", ...step(2) }}
        >
          Yes! When can you visit?
        </p>
      </div>
    </div>
  );
}
