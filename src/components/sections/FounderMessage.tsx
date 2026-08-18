import { UserRound } from "lucide-react";
import Container from "../ui/Container";

export default function FounderMessage() {
  return (
    <section
      aria-label="A message from the founder"
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--bg-page)" }}
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            aria-hidden="true"
            className="font-serif text-6xl leading-none md:text-7xl"
            style={{ color: "var(--brand-cta)" }}
          >
            &ldquo;
          </span>

          <blockquote className="mt-2">
            <p
              className="text-2xl font-medium italic leading-relaxed md:text-3xl"
              style={{ color: "var(--brand-heading)" }}
            >
              Olmyn Technologies was created to bridge the gap between learning
              and building. Our goal is to help students develop practical
              skills through real projects while delivering quality technology
              solutions for businesses.
            </p>
          </blockquote>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--bg-hover)" }}
            >
              <UserRound size={22} style={{ color: "var(--brand-cta)" }} strokeWidth={1.75} />
            </span>
            <cite className="text-sm font-medium not-italic" style={{ color: "var(--text-secondary)" }}>
              — Founder, Olmyn Technologies
            </cite>
          </div>
        </div>
      </Container>
    </section>
  );
}
