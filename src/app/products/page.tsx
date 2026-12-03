import Image from "next/image";
import PageHero from "../../components/sections/PageHero";
import CtaBand from "../../components/sections/CtaBand";
import Button from "../../components/ui/Button";
import Container from "../../components/ui/Container";
import Screenshot from "../../components/ui/Screenshot";
import { products } from "../../data/products";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Products",
  description: "Software made and owned by Olmyn Technologies, starting with Olpaid, school fee management for Nigerian schools.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Software that solves everyday problems at work" intro="We choose one specific problem, build a product around it and keep improving it. Olpaid is our first." />

      {products.map((product) => (
        <section key={product.slug} className="py-16 md:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <Image src={product.icon} alt="" width={56} height={56} unoptimized />
              <h2 className="mt-5 text-4xl text-navy">{product.name}</h2>
              <p className="mt-1 text-muted">{product.audience}</p>
              <p className="mt-5 text-xl font-medium">{product.tagline}</p>
              <p className="mt-3 leading-relaxed">{product.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={`/products/${product.slug}?request=A+demo#demo`} event={`${product.slug}_demo_click`}>
                  Book a Demo
                </Button>
                <Button href={`/products/${product.slug}`} variant="secondary" event={`${product.slug}_explore_click`}>
                  Explore {product.name}
                </Button>
              </div>
            </div>
            <Screenshot {...product.image} eager sizes="(min-width: 1024px) 620px, 100vw" />
          </Container>
        </section>
      ))}

      <CtaBand title="Need software made for your organisation?" text="We also build custom web applications for businesses, schools and organisations.">
        <Button href="/solutions/business-applications" variant="light" event="custom_software_click">
          See Business Applications
        </Button>
      </CtaBand>
    </>
  );
}
