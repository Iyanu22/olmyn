import Container from "../ui/Container";
import { processSteps as steps } from "../../data/packages";

export default function ProcessTimeline() {
  return (
    <section aria-labelledby="process-heading" className="py-20 md:py-28" style={{ backgroundColor: "var(--bg-page)" }}>
      <Container>
        <div className="max-w-2xl">
          <h2 id="process-heading" className="text-3xl md:text-4xl font-medium tracking-tight" style={{ color: "var(--brand-heading)" }}>
            How it works
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            A clear, low-risk process. You always know what you&apos;re paying for and what happens next.
          </p>
        </div>

        <ol className="mt-12 flex flex-col gap-8 md:flex-row md:items-start md:gap-4">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="flex flex-1 gap-4 md:flex-col md:gap-0 md:text-center">
              <div className="flex flex-col items-center md:w-full">
                <div className="flex items-center md:w-full">
                  {index > 0 && (
                    <span aria-hidden="true" className="hidden h-0.5 flex-1 md:block" style={{ backgroundColor: "var(--border-default)" }} />
                  )}
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-white)", border: "1px solid var(--border-default)", boxShadow: "0 8px 18px -10px rgba(0,27,83,0.25)" }}
                  >
                    <Icon size={18} aria-hidden="true" strokeWidth={1.75} style={{ color: "var(--brand-cta)" }} />
                  </span>
                  {index < steps.length - 1 && (
                    <span aria-hidden="true" className="hidden h-0.5 flex-1 md:block" style={{ backgroundColor: "var(--border-default)" }} />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <span aria-hidden="true" className="mt-1 w-0.5 flex-1 md:hidden" style={{ minHeight: "1.5rem", backgroundColor: "var(--border-default)" }} />
                )}
              </div>

              <div className="pt-1 md:mt-4 md:pt-0">
                <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                  {index + 1}
                </p>
                <h3 className="text-base font-medium" style={{ color: "var(--brand-heading)" }}>
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed md:mx-auto md:max-w-[11rem]" style={{ color: "var(--text-secondary)" }}>
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
