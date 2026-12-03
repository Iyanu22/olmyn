import { Check } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { packages } from "../../data/packages";

const billing = {
  project: { label: "Project fee, paid once", suffix: "", style: "" },
  monthly: { label: "Recurring fee, paid every month", suffix: " a month", style: "bg-sky" },
};

/** Website packages. Each button opens the enquiry form further down the same page. */
export default function Packages() {
  return (
    <section id="packages" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="Website packages">Choose a website as a one-off project. Add Monthly care if you&apos;d like us to keep it up to date.</SectionHeading>
        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-0">
          {packages.map((item) => (
            <article key={item.name} className={`flex flex-col border border-line p-6 md:p-8 lg:row-span-7 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:not-first:border-l-0 ${billing[item.billing].style}`}>
              <div>
                <h3 className="text-xl text-navy">{item.name}</h3>
                <p className="mt-1">{item.audience}</p>
              </div>
              <div className="mt-5">
                <p>
                  From <span className="text-3xl font-semibold text-navy">{item.startingPrice}</span>
                  {billing[item.billing].suffix}
                </p>
                <p className="mt-1 text-sm">{billing[item.billing].label}</p>
              </div>
              <ul className="mt-5 space-y-2.5">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-navy" />
                    {line}
                  </li>
                ))}
              </ul>
              {[
                { title: "Not included", text: item.excludes },
                { title: "You provide", text: item.youProvide },
                { title: "Support", text: item.support },
              ].map(({ title, text }) => (
                <div key={title} className="mt-5 border-t border-line pt-4 text-[0.9375rem]">
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-0.5">{text}</p>
                </div>
              ))}
              <div className="mt-7 flex flex-col">
                <Button href={`?request=A+quote&service=${encodeURIComponent(item.name)}#enquire`} variant="secondary" event="package_click">
                  {item.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
        <dl className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
          <div>
            <dt className="font-semibold text-navy">Domain and hosting</dt>
            <dd className="mt-1">Outside providers charge for these, so they&apos;re separate from every package. We can set them up for you and list the cost in your quote.</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Payment</dt>
            <dd className="mt-1">We agree the price, scope and date in writing first. You pay a deposit to start, then the rest in stages.</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
