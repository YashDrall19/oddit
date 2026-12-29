const message =
  "Hello! I visited your website and would like to discuss a project.";
export const brand = {
  name: "Oddit",
  logo: "/mark.svg",
  tagline:
    "A creative technology partner for businesses that want to stand out.",
  descriptor: "Creative technology studio",
  get description() {
    return (
      this.name +
      " brings website and app development, UI/UX, video, graphic design, CRM and architectural visualization together in one creative studio."
    );
  },
  phone: "+918377059488",
  phoneDisplay: "+91 83770 59488",
  whatsapp: "918377059488",
  email: "drall.yash@gmail.com",
  socials: [] as { label: string; href: string }[],
  domain:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || undefined,
  primary: "#6657FF",
  secondary: "#00D5FF",
  get chat() {
    return (
      "https://wa.me/" + this.whatsapp + "?text=" + encodeURIComponent(message)
    );
  },
  get call() {
    return "tel:" + this.phone;
  },
  get mail() {
    return "mailto:" + this.email;
  },
};
export const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];
