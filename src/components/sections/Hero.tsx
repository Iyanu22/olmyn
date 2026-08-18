"use client";

import { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const techChips = [
  { label: "React", position: "top-[14%] left-[8%]" },
  { label: "Next.js", position: "top-[20%] right-[10%]" },
  { label: "Flutter", position: "bottom-[26%] left-[13%]" },
  { label: "IoT", position: "bottom-[16%] right-[15%]" },
  { label: "Cloud", position: "top-[46%] left-[3%]" },
  { label: "AI", position: "top-[44%] right-[5%]" },
];

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.15, 60);

  return (
    <section
      className={`${inter.variable} relative isolate flex min-h-[88vh] items-center justify-center overflow-hidden px-6`}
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
        <div
          className="hero-blob-3 absolute top-1/3 right-1/4 h-72 w-72 rounded-full"
          style={{ backgroundColor: "var(--hero-blob-color)", filter: "blur(100px)" }}
        />
      </div>

      {/* Floating tech chips — decorative, hidden on small screens to keep mobile clean */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        {techChips.map((chip) => (
          <span
            key={chip.label}
            className={`absolute rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/5 ${chip.position}`}
          >
            {chip.label}
          </span>
        ))}
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center py-24 text-center lg:max-w-5xl">
        <span
          className="hero-fade-in inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium text-white backdrop-blur-[20px]"
          style={{ backgroundColor: "var(--hero-badge-bg)", border: "1px solid var(--hero-badge-border)" }}
        >
          Building the Future Through Technology
        </span>

        <h1
          className={`${inter.className} hero-fade-in mt-6 max-w-3xl text-4xl font-extrabold leading-[0.92] tracking-tight text-white sm:text-5xl md:text-6xl lg:max-w-5xl lg:text-7xl`}
        >
          BUILDING TOMORROW&apos;S SOFTWARE PROFESSIONALS
        </h1>

        <p
          className={`${inter.className} hero-fade-in-delayed mt-6 max-w-[680px] text-[22px] font-normal leading-relaxed text-white/[82%]`}
        >
          Empowering individuals to build careers and help businesses solve
          real-world problems with innovative software.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/enroll"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--brand-cta)] px-7 py-3.5 text-lg/10 font-medium text-white transition-colors hover:bg-[var(--hero-cta-hover)]"
          >
            Enroll in Training
          </Link>
          <Link
            href="/#software-solutions-heading"
            className="inline-flex items-center justify-center rounded-lg border border-white px-7 py-3.5 text-lg font-medium text-white transition-colors hover:bg-white/10"
          >
            View Our Services
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-1.5 text-white/50 md:bottom-8">
        <span className="text-[16px] font-medium tracking-widest">DISCOVER MORE</span>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
    </section>
  );
}
