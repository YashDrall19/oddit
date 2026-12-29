import { capabilities } from "@/data/capabilities";
import { notFound } from "next/navigation";
import { services, number } from "@/data/services";
import { projects } from "@/data/projects";
import { ServiceArt, CTA, Process, Faq } from "@/components/Sections";
import { Action, Label } from "@/components/Elements";
import { ProjectCard } from "@/components/Portfolio";
import { seo, Schema, organization } from "@/lib/seo";
import { brand } from "@/data/branding";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await lookup(props);
  return seo(s.title, s.description, "/services/" + s.slug);
}
export default async function Detail(props: Props) {
  const s = await lookup(props);
  const work = projects.filter((p) => p.service === s.slug);
  return (
    <div style={{ "--accent": s.accent } as React.CSSProperties}>
      <Schema
        value={{
          "@type": "Service",
          name: s.title,
          description: s.description,
          provider: organization,
          url: brand.domain && brand.domain + "/services/" + s.slug,
          serviceType: s.capabilities,
        }}
      />
      <section className="wrap detail-hero split items-center">
        <div>
          <Label>Services / {number(services.indexOf(s))}</Label>
          <h1>{s.title}</h1>
          <p>{s.description}</p>
          <Action href={"/contact?service=" + s.slug}>Discuss a project</Action>
        </div>
        <div className="artboard">
          <ServiceArt priority service={s} />
        </div>
      </section>
      <section className="paper">
        <div className="wrap blockspace split">
          <div className="pin">
            <Label>What we offer</Label>
            <h2>{s.offer}</h2>
          </div>
          <ol className="offer">
            {s.capabilities.map((c, i) => (
              <li key={c} data-reveal>
                <span>{number(i)}</span>
                <div>
                  {c}
                  <p>{capabilities[c]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap blockspace split items-center">
        <div>
          <Label>Benefits</Label>
          <h2>What this makes possible.</h2>
          <ul className="benefits">
            {s.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="meta mb-4">Related work</h2>
          {work.map((p) => (
            <ProjectCard project={p} key={p.slug} />
          ))}
        </div>
      </section>
      <Process service={s} />
      <Faq items={s.faq} />
      <CTA service={s} />
    </div>
  );
}
