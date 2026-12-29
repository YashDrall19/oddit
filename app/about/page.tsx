import {
  PageHero,
  Process,
  ServiceGrid,
  Why,
  CTA,
} from "@/components/Sections";
import { Label } from "@/components/Elements";
import { brand } from "@/data/branding";
import { seo } from "@/lib/seo";
export const metadata = seo("About the studio", brand.tagline, "/about");
export default function About() {
  return (
    <>
      <PageHero
        label={"About " + brand.name}
        title={
          <>
            We are built around ideas, creativity, and{" "}
            <span className="gradient">technology.</span>
          </>
        }
        art={1}
      />
      <section className="paper">
        <div className="wrap blockspace split">
          <div>
            <Label>Who we are</Label>
            <h2>One studio for the whole idea.</h2>
            <p>
              {brand.name} brings design, development and visual storytelling
              together. A project can start with a sketch of a space, a problem
              your sales team faces, or an idea for a new product.
            </p>
          </div>
          <div className="rows" data-reveal>
            {[
              [
                "Our philosophy",
                "Start with the person on the other side of the screen. Every interaction should make the next step easier to see.",
              ],
              [
                "Our mission",
                "Help businesses express what makes them different and build tools their customers can use with confidence.",
              ],
              [
                "Our vision",
                "A brand should feel familiar in every setting, from a launch film to an everyday app or a physical space.",
              ],
              [
                "Our approach",
                "We bring technical questions into early design reviews and test ideas with working prototypes before refining the details.",
              ],
            ].map(([h, p]) => (
              <article data-item key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <ServiceGrid />
      <Why />
      <CTA />
    </>
  );
}
