import Link from "next/link";
import Container from "../ui/Container";
import HeroVisual from "../illustrations/HeroVisual";
import { packages } from "../../data/packages";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-gradient-start)]";

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden py-12 md:py-16 lg:py-20"
      style={{ background: "linear-gradient(180deg, var(--hero-gradient-start) 0%, var(--hero-gradient-mid) 100%)" }}
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <h1 className="text-[2rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-[2.5rem] xl:text-5xl">
            <span className="block">Get found on Google.</span>
            <span className="block">Get messaged on WhatsApp.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85 md:text-xl">
            Websites for Nigerian schools, shops and small businesses.{" "}
            <strong className="whitespace-nowrap font-semibold text-white">From {packages[0].startingPrice}.</strong>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact?reason=visibility-review"
              className={`inline-flex items-center justify-center rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-[var(--brand-heading)] transition-opacity hover:opacity-90 ${focusRing}`}
            >
              Get a free review
            </Link>
            <Link
              href="#packages"
              className={`inline-flex items-center justify-center rounded-lg border border-white/40 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              See prices
            </Link>
          </div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
