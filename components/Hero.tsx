import { ArrowDown } from "lucide-react";
import Exhibit from "./Exhibit";
import { Action, Label, Star } from "./Elements";
import { brand } from "@/data/branding";
const words = [
  "Design",
  "Development",
  "Innovation",
  "Creativity",
  "Strategy",
  "Technology",
  "Experience",
];
export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="sky" aria-hidden>
          {Array.from({ length: 95 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 79.89) % 100) + "%",
                top: ((i * i * 91.67) % 98) + "%",
                animationDelay: -(i % 7) + "s",
              }}
            />
          ))}
        </div>
        <div className="wrap stage">
          <div className="herotext">
            <Label>{brand.descriptor}</Label>
            <h1>
              {["We build digital", "experiences that", "move the world."].map(
                (line, i) => (
                  <span key={i} className="line">
                    <span className={i === 2 ? "gradient" : ""}>{line} </span>
                  </span>
                ),
              )}
            </h1>
            <p className="intro-motion">
              We combine creativity, technology, and strategic thinking to build
              extraordinary digital experiences that help businesses grow,
              connect, and stand out.
            </p>
            <div className="actions intro-motion">
              <Action href="/services">Explore our services</Action>
              <Action href="/contact" outline>
                Let’s build something
              </Action>
            </div>
          </div>
          <Exhibit />
          <a href="#studio" className="scroll-link">
            <span className="circle">
              <ArrowDown size={17} />
            </span>
            Scroll to explore
          </a>
        </div>
      </section>
      <div className="ticker">
        {[0, 1, 2, 3].map((n) => (
          <div aria-hidden={n !== 0} key={n}>
            {words.map((w) => (
              <span key={w}>
                {w}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
