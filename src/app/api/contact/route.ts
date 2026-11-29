import { NextRequest, NextResponse } from "next/server";
import { mailConfig, sendContact } from "@/features/contact/mail";
import { checkContactLimit } from "@/features/contact/rate-limit";
import { contactSchema } from "@/features/contact/schema";

export const runtime = "nodejs";

function failure(status: number, reason: string, headers?: HeadersInit) {
  return NextResponse.json({ reason }, { status, headers });
}

export async function POST(request: NextRequest) {
  const config = mailConfig();
  if (!config) return failure(503, "email-unavailable");
  const origin = request.headers.get("origin");
  try {
    if (
      !origin ||
      new URL(origin).host !==
        (request.headers.get("host") ?? request.nextUrl.host)
    )
      return failure(403, "invalid-origin");
  } catch {
    return failure(403, "invalid-origin");
  }
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return failure(415, "invalid-content-type");

  const maximumBytes = 16_384;
  if (Number(request.headers.get("content-length")) > maximumBytes)
    return failure(413, "message-too-large");
  const reader = request.body?.getReader();
  if (!reader) return failure(400, "invalid-input");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let size = 0;
  let values;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maximumBytes) {
        await reader.cancel();
        return failure(413, "message-too-large");
      }
      text += decoder.decode(value, { stream: true });
    }
    values = contactSchema.safeParse(JSON.parse(text + decoder.decode()));
  } catch {
    return failure(400, "invalid-input");
  } finally {
    reader.releaseLock();
  }
  if (!values.success) return failure(400, "invalid-input");

  try {
    if (!(await checkContactLimit(request.headers)))
      return failure(429, "rate-limited", { "Retry-After": "600" });
    if (!(await sendContact(values.data, config)))
      return failure(502, "delivery-failed");
    return NextResponse.json({ sent: true }, { status: 200 });
  } catch {
    return failure(502, "delivery-failed");
  }
}
