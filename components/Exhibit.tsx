"use client";
import { Component, useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Fallback extends Component<{
  children: React.ReactNode;
  onError: () => void;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const forms = ["Knot", "Orbit", "Wave"];
export default function Exhibit() {
  const [variant, set] = useState(0),
    [live, setLive] = useState(false),
    [ready, setReady] = useState(false),
    [active, setActive] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const show = useCallback(() => setReady(true), []);
  useEffect(() => {
    const el = ref.current!,
      mm = matchMedia("(prefers-reduced-motion: reduce)");
    const check = () => {
      setReady(false);
      setLive(
        !mm.matches && !!document.createElement("canvas").getContext("webgl2"),
      );
    };
    check();
    mm.addEventListener("change", check);
    const observer = new IntersectionObserver(([entry]) =>
      setActive(entry.isIntersecting),
    );
    observer.observe(el);
    const lost = () => {
      setReady(false);
      setLive(false);
    };
    el.addEventListener("webglcontextlost", lost, true);
    return () => {
      observer.disconnect();
      mm.removeEventListener("change", check);
      el.removeEventListener("webglcontextlost", lost, true);
    };
  }, []);
  const change = (delta: number) =>
    set((variant + delta + forms.length) % forms.length);
  return (
    <div className="exhibit">
      <div className="sculpture" ref={ref} aria-hidden>
        <Image
          key={variant}
          src={"/art/form-" + variant + ".webp"}
          alt=""
          fill
          unoptimized
          priority
          className={live && ready ? "poster hidden-poster" : "poster"}
        />
        {live && (
          <div className={"webgl " + (ready ? "ready" : "")}>
            <Fallback onError={() => setLive(false)}>
              <Scene variant={variant} ready={show} active={active} />
            </Fallback>
          </div>
        )}
      </div>
      <div className="controls" role="group" aria-label="Sculpture controls">
        <button
          className="circle"
          aria-label="Previous sculpture"
          onClick={() => change(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">{forms[variant]} sculpture </span>0
          {variant + 1}
          <i>
            <b style={{ transform: "translateX(" + variant * 100 + "%)" }} />
          </i>
          <span>03</span>
        </div>
        <button
          className="circle"
          aria-label="Next sculpture"
          onClick={() => change(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
