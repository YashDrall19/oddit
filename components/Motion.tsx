"use client";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { brand } from "@/data/branding";
gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function Motion() {
  const path = usePathname() ?? "/";
  const loader = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (pointer:fine)", () => {
      const lenis = new Lenis({ lerp: 0.13, anchors: true, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      const move = (e: PointerEvent) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>(
          ".magnetic,.tile,.project,.pillar",
        );
        if (cursor.current) {
          cursor.current.style.transform =
            "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
          cursor.current.style.opacity = target ? "1" : "0";
        }
        if (!target) return;
        const r = target.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        target.style.setProperty("--px", x * 100 + 50 + "%");
        target.style.setProperty("--py", y * 100 + 50 + "%");
        gsap.to(
          target,
          target.classList.contains("magnetic")
            ? { x: x * 9, y: y * 7, overwrite: "auto", duration: 0.3 }
            : {
                rotationY: x * 4,
                rotationX: y * -4,
                transformPerspective: 1200,
                overwrite: "auto",
                duration: 0.4,
              },
        );
      };
      const reset = (e: PointerEvent) => {
        const t = (e.target as HTMLElement).closest(
          ".magnetic,.tile,.project,.pillar",
        );
        if (
          t &&
          (!(e.relatedTarget instanceof Node) || !t.contains(e.relatedTarget))
        )
          gsap.to(t, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            overwrite: "auto",
          });
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerout", reset);
      return () => {
        lenis.destroy();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerout", reset);
      };
    });
    return () => mm.revert();
  }, []);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (first.current && path === "/" && loader.current) {
          const layer = loader.current;
          tl.set(layer, { visibility: "visible" })
            .from(layer.querySelectorAll("b"), {
              y: 14,
              opacity: 0,
              duration: 0.24,
              stagger: 0.025,
            })
            .fromTo(
              layer.querySelector("i"),
              { scaleX: 0 },
              { scaleX: 1, duration: 0.42 },
              0,
            )
            .to(
              layer.querySelector("span"),
              { textContent: 100, snap: { textContent: 1 }, duration: 0.42 },
              0,
            )
            .to(
              layer,
              { yPercent: -101, duration: 0.42, ease: "power3.inOut" },
              0.4,
            );
        } else tl.fromTo(".wipe", { scaleY: 1 }, { scaleY: 0, duration: 0.38 });
        first.current = false;
        const lines = document.querySelectorAll("h1 .line > span");
        const heading = lines.length ? lines : document.querySelectorAll("h1");
        if (heading.length)
          tl.from(
            heading,
            {
              yPercent: lines.length ? 105 : 12,
              opacity: 0,
              stagger: 0.075,
              duration: 0.72,
            },
            "-=.27",
          );
        const intro = document.querySelectorAll(".intro-motion");
        if (intro.length)
          tl.from(
            intro,
            { opacity: 0, y: 14, duration: 0.55, stagger: 0.08 },
            "-=.52",
          );
        gsap.utils
          .toArray<HTMLElement>("[data-reveal],.footcols")
          .forEach((el) => {
            const children = el.querySelectorAll(":scope > [data-item]");
            gsap.from(children.length ? children : el, {
              y: 30,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
              stagger: 0.065,
              clearProps: "opacity,transform",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
            });
          });
        gsap.utils.toArray<HTMLElement>(".mask-art").forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 0 100% 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }),
        );
        gsap.utils.toArray<HTMLElement>(".drift").forEach((el) =>
          gsap.fromTo(
            el,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: el, scrub: 1 },
            },
          ),
        );
        gsap.utils.toArray<HTMLElement>(".progress").forEach((el) =>
          gsap.from(el, {
            scaleY: 0,
            transformOrigin: "top",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top 65%",
              end: "bottom 68%",
              scrub: true,
            },
          }),
        );
        gsap.utils.toArray<HTMLElement>(".words").forEach((el) => {
          gsap.from(el.querySelectorAll("span"), {
            yPercent: 35,
            opacity: 0,
            stagger: 0.048,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 91%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".rail").forEach((el) => {
          gsap.from(el, {
            xPercent: 5,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 65%",
              scrub: 0.6,
            },
            ease: "none",
          });
        });
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        // Filters and accordions change the positions of sections further down.
        let timeout: ReturnType<typeof setTimeout>;
        const observer = new ResizeObserver(() => {
          clearTimeout(timeout);
          timeout = setTimeout(() => ScrollTrigger.refresh(), 120);
        });
        const main = document.querySelector("main");
        if (main) observer.observe(main);
        return () => {
          observer.disconnect();
          clearTimeout(timeout);
          cancelAnimationFrame(id);
        };
      });
      return () => mm.revert();
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  return (
    <>
      <div ref={loader} aria-hidden className="loader">
        <div>
          {[...brand.name.toLowerCase()].map((c, i) => (
            <b key={i}>{c}</b>
          ))}
          <small>
            <span>0</span>%
          </small>
          <i />
        </div>
      </div>
      <div className="wipe" aria-hidden />
      <div className="cursor" ref={cursor} aria-hidden />
    </>
  );
}
