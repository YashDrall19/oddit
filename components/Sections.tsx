import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Orbit, Compass, Layers3, PenTool } from "lucide-react";
import { services, number, type Service } from "@/data/services";
import { questions } from "@/data/faqs";
import { brand } from "@/data/branding";
import Accordion from "./Accordion";
import { Action, Label, ChatIcon, Words } from "./Elements";

export function PageHero({
  label,
  title,
  copy,
  art,
}: {
  label: string;
  title: React.ReactNode;
  copy?: string;
  art?: number;
}) {
  return (
    <section
      className={"wrap pagehero " + (art !== undefined ? "with-art" : "")}
    >
      <div>
        <Label>{label}</Label>
        <h1>{title}</h1>
        {copy && <p className="intro-motion">{copy}</p>}
      </div>
      {art !== undefined && (
        <Image
          className="drift"
          alt=""
          priority
          width={720}
          height={720}
          src={"/art/form-" + art + ".webp"}
          unoptimized
        />
      )}
    </section>
  );
}
export function Introduction() {
  return (
    <section id="studio" className="wrap blockspace split items-center">
      <div className="mask-art">
        <Image
          className="drift"
          src="/art/form-1.webp"
          width={760}
          height={760}
          unoptimized
          alt=""
        />
      </div>
      <div data-reveal>
        <Label>About the studio</Label>
        <Words>We turn ambitious ideas into digital reality.</Words>
        <p>
          Great digital experiences are never accidental. They are designed,
          engineered, and refined with purpose. We bring creative thinking and
          modern technology together to build solutions that make a difference.
        </p>
        <Link className="textlink" href="/about">
          About us <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function ServiceArt({
  service,
  priority = false,
}: {
  service: Service;
  priority?: boolean;
}) {
  const name = service.art;
  return (
    <Image
      className={"object " + name}
      src={"/art/" + name + "-object.svg"}
      width={920}
      height={660}
      alt=""
      priority={priority}
      unoptimized
    />
  );
}
export function ServiceGrid() {
  return (
    <section className="wrap blockspace ruled">
      <div data-reveal className="sectionhead">
        <Label>Our services</Label>
        <Words>Everything you need to build your digital future.</Words>
        <p>
          From the first creative idea to the final digital product, we bring
          every essential capability under one roof.
        </p>
      </div>
      <div className="bento">
        {services.map((s, i) => (
          <div data-reveal key={s.slug}>
            <Link
              className="tile"
              style={{ "--accent": s.accent } as React.CSSProperties}
              href={"/services/" + s.slug}
            >
              <div className="flex items-center justify-between">
                <span className="meta">/ {number(i)}</span>
                <span className="circle">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <ServiceArt service={s} />
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
const pillars = [
  [
    PenTool,
    "Creative excellence",
    "A distinctive idea should be recognizable across a website, a video and a printed page.",
  ],
  [
    Orbit,
    "Technology that performs",
    "We plan for fast loading, clear error states and systems that are straightforward to maintain.",
  ],
  [
    Compass,
    "Strategy meets creativity",
    "We connect design choices to what your audience needs to do next.",
  ],
  [
    Layers3,
    "One partner. Seven capabilities.",
    "One brief can guide the identity, product, launch content and tools behind it.",
  ],
] as const;
export function Why() {
  return (
    <section className="paper">
      <div className="wrap blockspace">
        <div className="sectionhead" data-reveal>
          <Label>Why work with us</Label>
          <Words>
            More than a service provider. Your creative technology partner.
          </Words>
        </div>
        <div className="pillars" data-reveal>
          {pillars.map(([Icon, title, copy]) => (
            <article className="pillar" data-item key={title}>
              <Icon size={35} strokeWidth={1.5} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const steps = [
  ["Discover", "Understand the business, goals, audience and requirements."],
  [
    "Strategize",
    "Set priorities, agree on a direction and map out the project.",
  ],
  ["Design", "Build visual concepts, interfaces and creative experiences."],
  ["Develop", "Turn approved concepts into a working product."],
  ["Launch & refine", "Test, deploy and improve the final experience."],
];
export function Process({ service }: { service?: Service }) {
  return (
    <section className="wrap blockspace split ruled">
      <div className="pin">
        <Label>Our process</Label>
        <h2>
          {service
            ? "How we work."
            : "From an idea to something extraordinary."}
        </h2>
      </div>
      <div className="steps">
        <div className="progress" aria-hidden />
        <ol>
          {(service
            ? service.steps.map((v, i) => [
                ["Discover", "Plan", "Create", "Deliver"][i],
                v,
              ])
            : steps
          ).map(([title, copy], i) => (
            <li key={title} data-reveal>
              <span>{number(i)}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Statement() {
  return (
    <section className="statement">
      <div className="wrap blockspace">
        <Image
          src="/art/form-2.webp"
          width={720}
          height={720}
          unoptimized
          alt=""
          className="drift"
        />
        <div data-reveal>
          <h2>
            The future belongs to those who{" "}
            <span className="gradient">create it.</span>
          </h2>
          <p>
            We don’t believe in ordinary digital experiences. We believe in
            thoughtful design, meaningful technology, and creative execution
            that turns possibilities into reality.
          </p>
        </div>
      </div>
    </section>
  );
}
export function Faq({ items = questions }: { items?: string[][] }) {
  return (
    <section className="wrap blockspace split ruled">
      <div>
        <Label>FAQ</Label>
        <h2>Frequently asked questions.</h2>
      </div>
      <Accordion items={items} />
    </section>
  );
}
export function CTA({ service }: { service?: Service }) {
  return (
    <section className="cta">
      <Image
        src="/art/form-1.webp"
        width={920}
        height={920}
        unoptimized
        alt=""
      />
      <div className="wrap blockspace" data-reveal>
        <h2>
          Your next big idea deserves an extraordinary digital experience.
        </h2>
        <p>Let’s turn your vision into something remarkable.</p>
        <div className="actions justify-center">
          <Action
            href={"/contact" + (service ? "?service=" + service.slug : "")}
          >
            Start a project
          </Action>
          <a className="action ghost magnetic" href={brand.chat}>
            <ChatIcon />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
