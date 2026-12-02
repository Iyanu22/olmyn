import { ReactNode } from "react";
import Container from "../ui/Container";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section
      className="py-16 md:py-20"
      style={{
        background: "linear-gradient(180deg, var(--hero-gradient-start) 0%, var(--hero-gradient-mid) 100%)",
      }}
    >
      <Container>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-sm font-medium uppercase tracking-widest text-white/70">{eyebrow}</p>
          )}
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-white md:text-5xl">{title}</h1>
          {description && (
            <div className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              {description}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
