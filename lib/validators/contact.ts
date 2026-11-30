import { z } from "zod";
import { locales } from "@/lib/i18n/config";

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(6).max(20).optional().or(z.literal("")),
  message: z.string().min(10).max(2000),
  // Language of the page the visitor was on (for the confirmation email).
  locale: z.enum(locales).optional(),
  // Honeypot: real visitors never see or fill this.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
