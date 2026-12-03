import { Check } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { packages } from "../../data/packages";

/** Website packages. Each button opens the enquiry form further down the same page. */
export default function Packages() {
  return (
    <section id="packages" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="Website packages">Final price, scope and date are agreed in writing before you pay a deposit.</SectionHeading>
        <div className="mt-10 grid border border-line lg:grid-cols-3 lg:divide-x lg:divide-line">
          {packages.map(({ name, audience, startingPrice, monthly, includes, cta }) => (
            <article key={name} className="flex flex-col border-b border-line p-6 last:border-b-0 md:p-8 lg:border-b-0">
              <h3 className="text-xl text-navy">{name}</h3>
              <p className="mt-1">{audience}</p>
              <p className="mt-5">
                From <span className="text-3xl font-semibold text-navy">{startingPrice}</span>
                {monthly && " a month"}
              </p>
              <ul className="mb-8 mt-5 flex-1 space-y-2.5">
                {includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-blue" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href={`?request=A+quote&service=${encodeURIComponent(name)}#enquire`} variant="secondary" event="package_click">
                {cta}
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">Domain and hosting are billed separately.</p>
      </Container>
    </section>
  );
}
