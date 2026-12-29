import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { Label } from "@/components/Elements";
import { CTA } from "@/components/Sections";
import Image from "next/image";
import Link from "next/link";
import { seo } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return seo(p.name + " — Concept", p.summary, "/projects/" + p.slug);
}
export default async function Project(props: Props) {
  const p = await lookup(props),
    s = services.find((s) => s.slug === p.service)!,
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <section className="wrap detail-hero split items-center">
        <div>
          <Label>Concept project / {s.category}</Label>
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
          <Link className="textlink" href={"/services/" + s.slug}>
            {s.title}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <Image
          className="rounded-2xl"
          src={"/art/" + p.slug + ".svg"}
          alt={p.alt}
          width={920}
          height={660}
          unoptimized
          priority
        />
      </section>
      <section className="wrap split blockspace ruled">
        <div>
          <Label>The brief</Label>
          <h2>{p.brief}</h2>
        </div>
        <div className="rows">
          <article>
            <h3>Design direction</h3>
            <p>{p.approach}</p>
          </article>
          <article>
            <h3>Concept scope</h3>
            <p>{p.deliverables}</p>
          </article>
          <Link className="textlink" href={"/projects/" + next.slug}>
            Next project · {next.name} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <CTA service={s} />
    </>
  );
}
