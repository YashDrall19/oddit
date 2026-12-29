import { brand } from "@/data/branding";
import { services } from "@/data/services";
import { seo } from "@/lib/seo";
import { Label, ChatIcon } from "@/components/Elements";
import { Phone, Mail, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
export const metadata = seo(
  "Contact",
  "Start a project with " +
    brand.name +
    ". Discuss your brief by phone, WhatsApp, email or the project enquiry form.",
  "/contact",
);
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const initial = services.find((s) => s.slug === service)?.slug ?? "";
  return (
    <section className="wrap contact">
      <div className="pin">
        <Label>Contact</Label>
        <h1>
          Let’s create something{" "}
          <span className="gradient">extraordinary.</span>
        </h1>
        <div className="methods">
          <a href={brand.call}>
            <Phone />
            <div>
              Call now<span>{brand.phoneDisplay}</span>
            </div>
            <ArrowUpRight />
          </a>
          <a href={brand.chat}>
            <ChatIcon />
            <div>
              WhatsApp<span>Start a conversation</span>
            </div>
            <ArrowUpRight />
          </a>
          <a href={brand.mail}>
            <Mail />
            <div>
              Email<span>{brand.email}</span>
            </div>
            <ArrowUpRight />
          </a>
        </div>
      </div>
      <ContactForm key={initial} initial={initial} />
    </section>
  );
}
