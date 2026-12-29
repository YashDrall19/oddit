"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { brand, nav } from "@/data/branding";
import { Logo } from "./Elements";
export function Navigation() {
  const path = usePathname() ?? "/",
    dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  function close() {
    const panel = dialog.current;
    if (!panel?.open) return;
    panel.classList.add("closing");
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => panel.close(),
      matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 210,
    );
  }
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 25);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    dialog.current?.close();
  }, [path]);
  const links = nav.map(([label, url], i) => (
    <Link
      key={url}
      href={url}
      style={{ "--i": i } as React.CSSProperties}
      aria-current={
        (url === "/" ? path === url : path.startsWith(url)) ? "page" : undefined
      }
      onClick={close}
    >
      {label}
    </Link>
  ));
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap navrow">
        <Logo />
        <nav aria-label="Main">{links}</nav>
        <div className="flex items-center gap-3">
          <Link className="talk magnetic" href="/contact">
            Let’s Talk <ArrowUpRight size={18} />
          </Link>
          <button
            type="button"
            aria-label="Open navigation"
            aria-haspopup="dialog"
            className="hamburger circle"
            onClick={() => {
              dialog.current?.classList.remove("closing");
              dialog.current?.showModal();
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      <dialog
        data-lenis-prevent
        ref={dialog}
        aria-label="Navigation"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <div className="wrap">
          <div className="navrow">
            <div onClick={close}>
              <Logo />
            </div>
            <button
              className="circle"
              aria-label="Close navigation"
              onClick={close}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">{links}</nav>
          <a href={brand.mail}>{brand.email}</a>
          <a href={brand.chat}>WhatsApp ↗</a>
        </div>
      </dialog>
    </header>
  );
}
export function Top() {
  return (
    <button
      className="circle"
      aria-label="Back to top"
      onClick={() => {
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
        document.querySelector("main")?.focus({ preventScroll: true });
      }}
    >
      <ArrowUp size={19} />
    </button>
  );
}
