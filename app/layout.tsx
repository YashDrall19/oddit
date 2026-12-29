import type { Metadata } from "next";
import localFont from "next/font/local";
import { brand } from "@/data/branding";
import { organization, Schema } from "@/lib/seo";
import Footer from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import Motion from "@/components/Motion";
import "lenis/dist/lenis.css";
import "./globals.css";
const sora = localFont({
  src: "./fonts/Sora.ttf",
  weight: "600",
  variable: "--sora",
  display: "swap",
});
const inter = localFont({
  src: [
    { path: "./fonts/Inter-400.woff2", weight: "400" },
    { path: "./fonts/Inter-600.woff2", weight: "600" },
  ],
  variable: "--inter",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: brand.domain ? new URL(brand.domain) : null,
  title: { default: brand.name, template: "%s | " + brand.name },
  description: brand.description,
  icons: { icon: brand.logo },
  robots: brand.domain ? undefined : { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={sora.variable + " " + inter.variable}
      style={
        {
          "--primary": brand.primary,
          "--secondary": brand.secondary,
        } as React.CSSProperties
      }
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Schema value={organization} />
        <Motion />
        <Navigation />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
