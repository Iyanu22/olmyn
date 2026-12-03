import { ReactNode } from "react";
import Container from "../ui/Container";

type Props = { title: string; text?: string; children: ReactNode; tone?: "navy" | "forest" };

export default function CtaBand({ title, text, children, tone = "navy" }: Props) {
  return (
    <section className={`py-16 text-white md:py-20 ${tone === "navy" ? "bg-navy" : "bg-forest"}`}>
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-[1.75rem] leading-tight md:text-4xl md:leading-tight">{title}</h2>
          {text && <p className="mt-4 text-lg leading-relaxed">{text}</p>}
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
      </Container>
    </section>
  );
}
