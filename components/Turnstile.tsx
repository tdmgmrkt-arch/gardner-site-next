"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile widget, rendered explicitly.
 *
 * Env-gated: renders nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set.
 * The widget writes its token into a hidden `cf-turnstile-response` input
 * inside the enclosing <form>, which the submit handler reads and checks
 * against /api/verify-turnstile before the lead goes to LeadConnector.
 *
 * Tokens are single-use. These forms stay on the page after a failed
 * submission, so the parent bumps `resetKey` after every non-success result
 * and we hand the visitor a fresh token for the retry.
 */

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile script failed to load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

/**
 * Error codes meaning the widget itself could not run: bad site key (1101xx,
 * 400020), domain not on the widget (110200), challenge iframe blocked
 * (200500). Failed or timed-out challenges are deliberately not included.
 */
const CANNOT_RUN = /^(1101\d\d|110200|200500|400020)$/;

let widgetCannotRun = false;

/**
 * True when the visitor never had a chance to pass the check: an ad blocker or
 * network stopped the script or iframe, or the site key is missing. The forms
 * submit those leads tagged `unavailable` instead of blocking them.
 */
export function isTurnstileUnavailable(): boolean {
  if (!TURNSTILE_SITE_KEY) return true;
  if (typeof window === "undefined" || !window.turnstile) return true;
  return widgetCannotRun;
}

export function Turnstile({ action, resetKey }: { action: string; resetKey: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    let cancelled = false;

    loadScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action,
          theme: "dark",
          size: "flexible",
          callback: () => {
            widgetCannotRun = false;
          },
          "error-callback": (code: unknown) => {
            widgetCannotRun = CANNOT_RUN.test(String(code));
          },
        });
      })
      .catch((err) => console.error("[turnstile]", err));

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
    };
  }, [action]);

  /* Fresh token after every failed attempt. */
  useEffect(() => {
    if (resetKey > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetKey]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={containerRef} className="min-h-[65px]" />;
}
