import { ReactNode } from "react";
import Container from "../ui/Container";

type Props = { title: string; intro?: ReactNode; children?: ReactNode; aside?: ReactNode };

/** Opening section of every inner page. */
export default function PageHero({ title, intro, children, aside }: Props) {
  return (
    <section className="bg-sky py-14 md:py-20">
      <Container className={aside ? "grid items-center gap-12 lg:grid-cols-2" : ""}>
        <div className={aside ? "" : "max-w-3xl"}>
          <h1 className="text-[2rem] leading-tight text-navy sm:text-4xl md:text-[2.75rem] md:leading-tight">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed">{intro}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {aside}
      </Container>
    </section>
  );
}
