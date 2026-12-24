"use client";

import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";

/**
 * PostHog: page views, clicks and session recordings, beside GA4.
 *
 * It starts only once NEXT_PUBLIC_POSTHOG_KEY is set in Vercel. Until
 * 2026-12-17 it was started with an empty key on every page, which did
 * nothing but print "PostHog was initialized without a token" to the
 * console.
 *
 * Never in the Studio, for the reason GA4 stays out of it (CH-012): editor
 * sessions are not visitors, and a recording of the Studio is a recording
 * of unpublished work. The test is on the path segment, not the string, per
 * the CSP lookahead note in CLAUDE.md. Never inside a frame either, which on
 * this site means the Studio's own preview of a page.
 *
 * Requests go through /ingest, the proxy in next.config.mjs, so the CSP's
 * 'self' already covers them.
 */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const IN_STUDIO = /^\/studio(\/|$)/;

if (
  typeof window !== "undefined" &&
  KEY &&
  !IN_STUDIO.test(window.location.pathname) &&
  window.self === window.top
) {
  posthog.init(KEY, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    // A dated set of defaults, so a library update cannot change what is
    // collected unannounced. From 2025-05-24 a page change made without a
    // full reload counts as a page view, which is every link inside this
    // site; before it, only the page a visitor landed on was counted.
    defaults: "2026-08-30",
    // Anything typed into a field is hidden in recordings whatever the
    // project's own setting says. The contact form takes free text on a
    // health site.
    session_recording: { maskAllInputs: true },
  });
}

export function CSPostHogProvider({ children }: { children: React.ReactNode }) {
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
