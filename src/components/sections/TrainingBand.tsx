import { GraduationCap } from "lucide-react";
import Link from "next/link";
import Container from "../ui/Container";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

/** Compact secondary section: training sits behind the core SME offer on the homepage. */
export default function TrainingBand() {
  return (
    <section aria-labelledby="training-band-heading" className="py-16 md:py-20" style={{ backgroundColor: "var(--bg-page)" }}>
      <Container>
        <div
          className="flex flex-col items-start gap-6 rounded-2xl border p-6 md:flex-row md:items-center md:justify-between md:p-8"
          style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-hover)" }}
        >
          <div className="flex gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
              <GraduationCap size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <h2 id="training-band-heading" className="text-xl font-medium" style={{ color: "var(--brand-heading)" }}>
                Want to learn these skills yourself?
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed md:text-base" style={{ color: "var(--text-secondary)" }}>
                We also run practical, beginner-friendly classes in web development and digital skills,
                taught by building real projects.
              </p>
            </div>
          </div>
          <Link href="/training" className={`btn-secondary shrink-0 text-center ${focusRing}`}>
            Explore Training
          </Link>
        </div>
      </Container>
    </section>
  );
}
