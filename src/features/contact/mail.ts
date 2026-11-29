import { z } from "zod";
import { type ContactValues, formatMessage } from "./schema";

const mailEnvironment = z.object({
  RESEND_API_KEY: z.string().min(1),
  CONTACT_FROM_EMAIL: z.email(),
  CONTACT_TO_EMAIL: z.email(),
});

export function mailConfig() {
  const result = mailEnvironment.safeParse(process.env);
  return result.success ? result.data : undefined;
}

export async function sendContact(
  values: ContactValues,
  config: NonNullable<ReturnType<typeof mailConfig>>,
) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.CONTACT_FROM_EMAIL,
      to: [config.CONTACT_TO_EMAIL],
      reply_to: values.email,
      subject: values.subject,
      text: formatMessage(values),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return false;
  const result = z
    .object({ id: z.string().min(1) })
    .safeParse(await response.json());
  return result.success;
}
