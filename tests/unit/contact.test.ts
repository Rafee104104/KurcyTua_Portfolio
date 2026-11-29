import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";
import { contactSchema, emailDraft } from "@/features/contact/schema";

const values = {
  name: "Example Researcher",
  email: "person@example.com",
  organization: "",
  subject: "Research & collaboration",
  message: "I would like to discuss a collaboration.",
  website: "",
};
const origin = "https://portfolio.example";

function configureMail() {
  vi.stubEnv("RESEND_API_KEY", "test-token");
  vi.stubEnv("CONTACT_FROM_EMAIL", "sender@example.com");
  vi.stubEnv("CONTACT_TO_EMAIL", "recipient@example.com");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
}

function createRequest(body: unknown = values, sender = origin) {
  return new NextRequest(`${origin}/api/contact`, {
    method: "POST",
    headers: { Origin: sender, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("contact form", () => {
  it("rejects invalid fields and encodes an email draft", () => {
    expect(
      contactSchema.safeParse({
        ...values,
        email: "wrong",
        subject: "line\nbreak",
      }).success,
    ).toBe(false);
    expect(emailDraft("recipient@example.com", values)).toContain(
      "Research%20%26%20collaboration",
    );
  });

  it("returns an unavailable response without a configured mail provider", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await POST(createRequest())).status).toBe(503);
  });

  it("rejects cross-origin and honeypot submissions before provider access", async () => {
    configureMail();
    const provider = vi.fn();
    vi.stubGlobal("fetch", provider);
    expect(
      (await POST(createRequest(values, "https://other.example"))).status,
    ).toBe(403);
    expect(
      (await POST(createRequest({ ...values, website: "spam" }))).status,
    ).toBe(400);
    expect(provider).not.toHaveBeenCalled();
  });

  it("confirms sending only when the provider returns a successful message id", async () => {
    configureMail();
    const provider = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 502 }))
      .mockResolvedValueOnce(Response.json({ id: "test-message" }));
    vi.stubGlobal("fetch", provider);
    expect((await POST(createRequest())).status).toBe(502);
    const response = await POST(createRequest());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ sent: true });
  });
});
