import { brand } from "@/data/branding";
import type { Metadata } from "next";
export function seo(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = brand.domain && brand.domain + path;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      siteName: brand.name,
      title: path === "/" ? title : title + " | " + brand.name,
      description,
      url,
      images: brand.domain
        ? [
            {
              url: brand.domain + "/share",
              width: 1200,
              height: 630,
              alt: brand.name + " — " + brand.descriptor,
            },
          ]
        : [],
    },
  };
}
export function Schema({ value }: { value: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export const organization = {
  "@type": "Organization",
  name: brand.name,
  url: brand.domain,
  logo: brand.domain && brand.domain + brand.logo,
  email: brand.email,
  telephone: brand.phone,
  sameAs: brand.socials.map((s) => s.href),
};
