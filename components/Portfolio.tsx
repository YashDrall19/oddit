"use client";
import { projects, type Project } from "@/data/projects";
import { services } from "@/data/services";
import { useState, useRef } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link className="project" href={"/projects/" + p.slug}>
      <div className="preview">
        <Image
          src={"/art/" + p.slug + ".svg"}
          width={920}
          height={660}
          alt={p.alt}
          unoptimized
        />
        <span className="circle">
          <ArrowUpRight />
        </span>
      </div>
      <div className="meta">
        Concept / {services.find((s) => s.slug === p.service)?.category}
      </div>
      <h3>{p.name}</h3>
      <p>{p.summary}</p>
    </Link>
  );
}
export default function Portfolio({
  featured = false,
}: {
  featured?: boolean;
}) {
  const [filter, set] = useState(""),
    list = useRef<HTMLDivElement>(null);
  const results = projects.filter((p) => !filter || p.service === filter);
  useGSAP(
    () => {
      const el = list.current!;
      el.scrollLeft = 0;
      if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
        gsap.fromTo(
          el.children,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.46,
            stagger: 0.046,
            clearProps: "transform,opacity",
          },
        );
    },
    { scope: list, dependencies: [filter], revertOnUpdate: true },
  );
  function shift(d: number) {
    const el = list.current!;
    const edge = el.scrollWidth - el.clientWidth;
    const left =
      d === 1 && el.scrollLeft >= edge - 3
        ? 0
        : d === -1 && el.scrollLeft < 2
          ? edge
          : el.scrollLeft +
            d *
              (el.children[1].getBoundingClientRect().left -
                el.children[0].getBoundingClientRect().left);
    el.scrollTo({
      left,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
      <div className="filters" role="group" aria-label="Project categories">
        {[{ slug: "", category: "All" }, ...services].map((s) => (
          <button
            key={s.slug}
            aria-pressed={s.slug === filter}
            onClick={() => set(s.slug)}
          >
            {s.category}
          </button>
        ))}
      </div>
      <div className={featured ? "rail" : "gallery"} ref={list}>
        {results.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {featured && (
        <div className="flex items-center justify-between mt-8">
          <Link href="/projects" className="textlink">
            View all projects <ArrowUpRight size={17} />
          </Link>
          {results.length > 1 && (
            <div className="flex gap-2">
              <button
                aria-label="Previous project"
                className="circle"
                onClick={() => shift(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                className="circle"
                aria-label="Next project"
                onClick={() => shift(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
