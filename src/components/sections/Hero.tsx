"use client";

import { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import HeroVisual from "../illustrations/HeroVisual";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-gradient-start)]";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.1, 40);

  return (
    <section
      className={`${inter.variable} relative isolate overflow-hidden px-6 py-16 md:py-20 lg:py-24`}
      style={{
        background:
          "radial-gradient(120% 90% at 50% 100%, var(--hero-radial-glow), transparent 65%), linear-gradient(180deg, var(--hero-gradient-start) 0%, var(--hero-gradient-mid) 100%)",
      }}
    >
      {/* Decorative background layer (grid + glow blobs) — subtle parallax on scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--hero-grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--hero-grid-line) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="hero-blob-1 absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full"
          style={{ backgroundColor: "var(--hero-blob-color)", filter: "blur(120px)" }}
        />
        <div
          className="hero-blob-2 absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full"
          style={{ backgroundColor: "var(--hero-blob-color)", filter: "blur(120px)" }}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[52%_48%] lg:gap-8">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span
            className="hero-fade-in inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium tracking-widest text-white backdrop-blur-[20px]"
            style={{ backgroundColor: "var(--hero-badge-bg)", border: "1px solid var(--hero-badge-border)" }}
          >
            WEBSITES &amp; DIGITAL PRESENCE FOR NIGERIAN BUSINESSES
          </span>

          <h1
            className={`${inter.className} hero-fade-in mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]`}
          >
            Make your business easy to find, understand and contact online
          </h1>

          <p
            className={`${inter.className} hero-fade-in-delayed mt-6 max-w-[560px] text-lg font-normal leading-relaxed text-white/[85%]`}
          >
            We build websites and landing pages for small businesses, with WhatsApp chat, enquiry forms and
            Google visibility built in. Then we help you keep them up to date so customers keep finding you.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/contact?reason=visibility-review"
              className={`inline-flex items-center justify-center rounded-lg bg-[var(--brand-cta)] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[var(--hero-cta-hover)] ${focusRing}`}
            >
              Get a Free Review
            </Link>
            <Link
              href="#packages"
              className={`inline-flex items-center justify-center rounded-lg border border-white px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              See Packages &amp; Prices
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/70 lg:justify-start">
            {["Clear written quotes", "Pay in milestones", "Based in Lagos"].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--hero-cta-hover)]" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-fade-in-delayed">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
