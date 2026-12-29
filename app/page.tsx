import Hero from "@/components/Hero";
import {
  CTA,
  Introduction,
  ServiceGrid,
  Why,
  Process,
  Statement,
  Faq,
} from "@/components/Sections";
import { Label, Words } from "@/components/Elements";
import Portfolio from "@/components/Portfolio";
import { brand } from "@/data/branding";
import { seo } from "@/lib/seo";
export const metadata = seo(
  brand.name + " — Creative Technology Studio",
  brand.description,
  "/",
);
export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServiceGrid />
      <Why />
      <section className="wrap blockspace">
        <div className="sectionhead" data-reveal>
          <Label>Featured projects</Label>
          <Words>Our work speaks through design and execution.</Words>
        </div>
        <Portfolio featured />
      </section>
      <Process />
      <Statement />
      <Faq />
      <CTA />
    </>
  );
}
