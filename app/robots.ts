import { brand } from "@/data/branding";
export default function robots() {
  return brand.domain
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: brand.domain + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
