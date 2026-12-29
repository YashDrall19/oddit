import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/data/branding";
export function Logo() {
  return (
    <Link className="logo" aria-label={brand.name + " home"} href="/">
      <Image
        unoptimized
        priority
        src={brand.logo}
        width={49}
        height={40}
        alt=""
      />
      {brand.name.toLowerCase()}
    </Link>
  );
}
export function Star() {
  return (
    <svg className="star" viewBox="0 0 32 32" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d="M16 1V31"
          transform={"rotate(" + i * 30 + " 16 16)"}
          stroke="currentColor"
          strokeWidth="3.5"
        />
      ))}
    </svg>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <Star />
      {children}
    </div>
  );
}
export function Action({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link className={"action magnetic" + (outline ? " ghost" : "")} href={href}>
      {children}
      <ArrowUpRight size={19} aria-hidden />
    </Link>
  );
}
export function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      viewBox="0 0 32 32"
      width="30"
      height="30"
    >
      <path
        fillRule="evenodd"
        d="M16 2a13.6 13.6 0 0 0-11.8 20.4L2 30l7.8-2a13.6 13.6 0 1 0 6.2-26Zm0 2.4a11.2 11.2 0 1 1-5.8 20.8l-4.8 1.2 1.3-4.5A11.2 11.2 0 0 1 16 4.4Z"
      />
      <path d="M10.7 9.5q.5-.5 1.8-.3c.4.1 1.9 3.5 1.7 4s-1.5 1.6-1.4 2c.5 1.3 3.1 3.6 4.7 4 .6.1 1.5-1.8 2-1.9.6-.1 3.9 1.5 3.9 2 .1 1.2-.5 2.4-1.6 3-3.8 2.3-12.9-5.2-12.5-10 .1-1.2.7-2.2 1.4-2.8Z" />
    </svg>
  );
}

export function Words({ children }: { children: string }) {
  return (
    <h2 className="words">
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="inline-block">{word}</span>
        </Fragment>
      ))}
    </h2>
  );
}
