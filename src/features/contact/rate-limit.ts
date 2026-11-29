import { createHash } from "node:crypto";
import { isIP } from "node:net";

const windowSeconds = 600;
const maximumMessages = 5;
const localEntries = new Map<string, { count: number; expires: number }>();
const counter =
  "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]); end; return n";

export async function checkContactLimit(headers: Headers) {
  const address =
    process.env.VERCEL === "1"
      ? headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
      : undefined;
  const fingerprint = createHash("sha256")
    .update(address && isIP(address) ? address : "unidentified")
    .digest("hex");
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || token) {
    if (!url?.startsWith("https://") || !token)
      throw new Error("Contact rate limit configuration is incomplete");
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        counter,
        1,
        `portfolio:contact:${fingerprint}`,
        windowSeconds,
      ]),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error("Contact rate limit store unavailable");
    const { result } = await response.json();
    if (typeof result !== "number")
      throw new Error("Invalid contact rate limit response");
    return result <= maximumMessages;
  }

  const now = Date.now();
  for (const [key, record] of localEntries)
    if (record.expires <= now) localEntries.delete(key);
  const previous = localEntries.get(fingerprint);
  if (previous) return ++previous.count <= maximumMessages;
  if (localEntries.size >= 5000) return false;
  localEntries.set(fingerprint, {
    count: 1,
    expires: now + windowSeconds * 1000,
  });
  return true;
}
