import { PageHero, ServiceArt, CTA } from "@/components/Sections";
import { Action } from "@/components/Elements";
import { services, number } from "@/data/services";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "Services",
  "Explore seven creative and technical services from websites and mobile apps to video editing and architectural visualization.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageHero
        label="Services"
        title={
          <>
            One creative partner.{" "}
            <span className="gradient">Seven powerful capabilities.</span>
          </>
        }
      />
      {services.map((s, i) => (
        <section
          className="wrap split ruled service-row items-center"
          key={s.slug}
          style={{ "--accent": s.accent } as React.CSSProperties}
        >
          <div className="artboard mask-art">
            <ServiceArt service={s} priority={!i} />
          </div>
          <div data-reveal>
            <div className="meta">Service / {number(i)}</div>
            <h2>{s.title}</h2>
            <p>{s.description}</p>
            <ul className="tags">
              {s.capabilities.slice(0, 4).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>{s.offer}</p>
            <Action href={"/services/" + s.slug} outline>
              Explore details
            </Action>
          </div>
        </section>
      ))}
      <CTA />
    </>
  );
}
