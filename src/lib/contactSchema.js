import { z } from "zod";
import { acceptedBudgetOptions, formSources, serviceOptions } from "@/data/contactOptions";

// Zod's optional speed-up probes for `new Function`, which the site's
// Content-Security-Policy forbids; the browser reports every probe as a CSP
// violation. Jitless mode skips the probe with no change to validation.
z.config({ jitless: true });

const values = (options) => options.map((option) => option.value);

// One schema for the contact form, used by the browser (field messages)
// and by the API route (the real check).
export const fieldMessages = {
  name: "Enter your name.",
  email: "Enter an email address, like name@example.com.",
  service: "Choose what you’d like help with.",
  description: "Tell us a little more: at least 10 characters.",
};

export const contactSchema = z.object({
  name: z.string().trim().min(2, fieldMessages.name).max(100),
  email: z.email(fieldMessages.email).max(254),
  business: z.string().trim().max(150).optional().default(""),
  service: z.enum(values(serviceOptions), { error: fieldMessages.service }),
  budget: z
    .enum([...values(acceptedBudgetOptions), ""])
    .optional()
    .default(""),
  location: z.string().trim().max(120).optional().default(""),
  description: z.string().trim().min(10, fieldMessages.description).max(5000),
  source: z.enum(formSources).optional().default("contact-page"),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(500).optional().default(""),
  turnstileToken: z.string().min(1).max(4096),
});

// Client-side check of the visible fields only (Turnstile is handled separately).
export const visibleFieldsSchema = contactSchema.pick({
  name: true,
  email: true,
  service: true,
  description: true,
});
