import { brand, nav } from "@/data/branding";
import { services } from "@/data/services";
import Link from "next/link";
import { Logo, ChatIcon } from "./Elements";
import { Top } from "./Navigation";
export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="footcols">
            <div>
              <Logo />
              <p>{brand.tagline}</p>
            </div>
            <div>
              <h2>Studio</h2>
              {nav.map(([label, url]) => (
                <Link key={url} href={url}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <h2>Capabilities</h2>
              {services.map((s) => (
                <Link key={s.slug} href={"/services/" + s.slug}>
                  {s.title}
                </Link>
              ))}
            </div>
            <div>
              <h2>Get in touch</h2>
              <a href={brand.call}>{brand.phoneDisplay}</a>
              <a href={brand.mail}>{brand.email}</a>
              <a href={brand.chat}>WhatsApp ↗</a>
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label} ↗
                </a>
              ))}
              <Link href="/contact">Start a project ↗</Link>
            </div>
          </div>
          <div className="copyright">
            © {new Date().getFullYear()} {brand.name}
            <Top />
          </div>
        </div>
      </footer>
      <aside aria-label="Quick contact">
        <a
          className="whatsapp"
          aria-label="Chat on WhatsApp"
          href={brand.chat}
          rel="noopener noreferrer"
          target="_blank"
        >
          <ChatIcon />
          <span>Chat on WhatsApp</span>
        </a>
      </aside>
    </>
  );
}
