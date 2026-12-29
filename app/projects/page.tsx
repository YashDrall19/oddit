import { PageHero, CTA } from "@/components/Sections";
import Portfolio from "@/components/Portfolio";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Projects",
  "Browse concept projects in digital design, development, creative production, CRM and architectural mapping.",
  "/projects",
);
export default function Projects() {
  return (
    <>
      <PageHero
        label="Projects"
        title={
          <>
            Selected <span className="gradient">work.</span>
          </>
        }
        copy="Seven self-initiated concepts, from a trail guide to a courtyard home. Each study explores a different design or engineering question."
      />
      <section className="wrap portfolio" aria-label="Project gallery">
        <h2 className="sr-only">Concept projects</h2>
        <Portfolio />
      </section>
      <CTA />
    </>
  );
}
