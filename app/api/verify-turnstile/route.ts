import { NextRequest, NextResponse } from "next/server";

/**
 * Cloudflare Turnstile verification.
 *
 * Browser -> this route -> Cloudflare siteverify. Tokens are single-use, so
 * the form hands out a fresh one after every failed attempt.
 *
 * Three outcomes, and the distinction matters:
 *
 *   verified    - Cloudflare affirmatively passed this token. Submit the lead.
 *   rejected    - Cloudflare affirmatively failed it (bad/expired/replayed
 *                 token, wrong action, hostname outside the allowlist).
 *                 Block the lead; this is what the control is for.
 *   unavailable - We could not get an answer: siteverify timed out, errored,
 *                 or the server is misconfigured. The visitor is NOT a proven
 *                 bot, so the caller submits the lead anyway and tags it for a
 *                 human to glance at. Losing a real plumbing lead costs the
 *                 client far more than letting a rare unverified one through.
 *
 * To make this control fail closed on infrastructure errors instead, change
 * the two `unavailable` returns below to `rejected`.
 */

const TURNSTILE_ACTION = "lead";
const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type Outcome = "verified" | "rejected" | "unavailable";

function result(outcome: Outcome, status = 200) {
  return NextResponse.json(
    { success: outcome === "verified", verification: outcome },
    { status }
  );
}

export async function POST(request: NextRequest) {
  const secret = process.env.TURNSTILE_SECRET_KEY ?? "";
  const expectedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean)
  );

  /* Not configured yet: the control is off, leads flow unimpeded. */
  if (!secret) return result("verified");

  if (expectedHostnames.size === 0) {
    console.error("[turnstile] TURNSTILE_SECRET_KEY is set but TURNSTILE_HOSTNAMES is empty.");
    return result("unavailable");
  }

  let token = "";
  try {
    const body = await request.json();
    token = typeof body?.token === "string" ? body.token : "";
  } catch {
    return result("rejected", 400);
  }

  /* A missing or absurd token is a definitive failure, not an outage. */
  if (!token || token.length > 2048) return result("rejected", 400);

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);

    const r = await fetch(SITEVERIFY, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(`siteverify ${r.status}`);

    const data = (await r.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };

    const ok =
      data.success === true &&
      data.action === TURNSTILE_ACTION &&
      typeof data.hostname === "string" &&
      expectedHostnames.has(data.hostname);

    if (!ok) {
      console.warn("[turnstile] rejected:", {
        success: data.success,
        action: data.action,
        hostname: data.hostname,
        errors: data["error-codes"],
      });
      return result("rejected", 403);
    }

    return result("verified");
  } catch (err) {
    console.error("[turnstile] siteverify failed:", err);
    return result("unavailable");
  }
}
