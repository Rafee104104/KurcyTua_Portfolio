import { z } from "zod";

const singleLine = (label: string, minimum: number, maximum: number) =>
  z
    .string()
    .trim()
    .min(minimum, `Enter ${label}.`)
    .max(maximum, `Use ${maximum} characters or fewer.`)
    .regex(/^[^\r\n]*$/, "Use a single line.");

export const contactSchema = z.object({
  name: singleLine("your full name", 2, 100),
  email: z.email("Enter a valid email address.").max(254),
  organization: singleLine("your organization", 0, 140),
  subject: singleLine("a subject", 3, 140),
  message: z
    .string()
    .trim()
    .min(10, "Enter at least 10 characters.")
    .max(3000, "Use 3,000 characters or fewer."),
  website: z.string().max(0, "Leave this field blank."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export function formatMessage(values: ContactValues) {
  const lines = [`From: ${values.name} <${values.email}>`];
  if (values.organization) lines.push(`Organization: ${values.organization}`);
  return [...lines, "", values.message].join("\n");
}

export function emailDraft(recipient: string, values: ContactValues) {
  return `mailto:${recipient}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(formatMessage(values))}`;
}
