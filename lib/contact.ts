import { z } from "zod";
import { services } from "@/data/services";
export const contactSchema = z.strictObject({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100)
    .regex(/^[^\r\n]+$/, "Use a single line."),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(28)
    .regex(/^\+?[\d ().-]+$/, "Enter a valid phone number.")
    .refine(
      (p) => /^\d{7,15}$/.test(p.replace(/\D/g, "")),
      "Enter 7 to 15 digits.",
    ),
  service: z
    .string()
    .refine(
      (v) => services.some((s) => s.slug === v) || v === "unsure",
      "Choose a service.",
    ),
  description: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(4000),
  budget: z.string().trim().max(100).optional(),
  message: z.string().trim().max(2000).optional(),
  website: z.string().max(0).optional(),
});
export type Enquiry = z.infer<typeof contactSchema>;
