import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import { founder } from "../../data/site";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

type FounderSectionProps = {
  variant?: "home" | "about";
  background?: "page" | "section";
};

export default function FounderSection({ variant = "home", background = "section" }: FounderSectionProps) {
  const isHome = variant === "home";
  const bio = isHome
    ? "Iyanuoluwa Olajide is a frontend developer, graphic designer and the founder of Olmyn Technologies. She builds responsive, user-friendly websites and creates the visual designs that help small businesses look as professional online as they are in person. When you work with Olmyn, you work directly with the person designing and building your site."
    : founder.bio;

  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: background === "page" ? "var(--bg-page)" : "var(--bg-section)" }}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-14">
          <div className="relative mx-auto w-48 md:w-full">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[28px] blur-2xl"
              style={{ background: "radial-gradient(65% 65% at 50% 40%, rgba(0,105,223,0.22), transparent 70%)" }}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl"
              style={{ backgroundColor: "var(--brand-cta)", opacity: 0.15 }}
            />
            <div className="overflow-hidden rounded-2xl border bg-white" style={{ borderColor: "var(--border-default)", boxShadow: "0 20px 45px -18px rgba(0,27,83,0.35)" }}>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={founder.image}
                  alt={`Portrait of ${founder.name}`}
                  fill
                  sizes="(min-width: 768px) 280px, 192px"
                  className="object-cover"
                  style={{ objectPosition: "50% 32%" }}
                />
              </div>
            </div>
          </div>

          <div>
            {isHome && (
              <p className="text-sm font-medium uppercase tracking-widest" style={{ color: "var(--brand-cta)" }}>
                Founder
              </p>
            )}
            <h2
              id="founder-heading"
              className="mt-2 text-2xl font-medium tracking-tight md:text-3xl"
              style={{ color: "var(--brand-heading)" }}
            >
              {founder.name}
            </h2>
            <p className="mt-1 text-sm font-medium md:text-base" style={{ color: "var(--brand-cta)" }}>
              {founder.title}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: "var(--text-secondary)" }}>
              {bio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {founder.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)] ${focusRing}`}
                  style={{ color: "var(--brand-cta)" }}
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
              {isHome && (
                <Link
                  href="/about"
                  className={`inline-flex items-center gap-2 rounded-sm text-sm font-medium transition-colors hover:text-[var(--brand-cta-hover)] ${focusRing}`}
                  style={{ color: "var(--brand-cta)" }}
                >
                  Learn More About the Founder
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
