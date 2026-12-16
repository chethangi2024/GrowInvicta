export type WebsiteStatus = "live" | "staging";
export type WebsiteStatusOverride = "automatic" | "live" | "staging";

const STAGING_HOST_SUFFIXES = [
  ".vercel.app",
  ".netlify.app",
  ".pages.dev",
  ".github.io",
  ".onrender.com",
  ".herokuapp.com",
  ".railway.app",
  ".fly.dev",
  ".web.app",
  ".firebaseapp.com",
  ".surge.sh",
  ".workers.dev",
  ".ngrok-free.app",
  ".ngrok.io",
] as const;

/**
 * Normalises a raw URL string and returns its lowercase hostname without trailing dots.
 */
export function normalizeWebsiteHostname(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, "");
    return hostname || null;
  } catch {
    return null;
  }
}

/**
 * Determines whether a website URL is "live" (custom domain) or "staging"
 * (temporary deployment/preview domain), respecting any explicit CMS override.
 */
export function getWebsiteStatus(
  url: string,
  statusOverride?: WebsiteStatusOverride
): WebsiteStatus {
  if (statusOverride === "live" || statusOverride === "staging") {
    return statusOverride;
  }

  const hostname = normalizeWebsiteHostname(url);
  if (!hostname) {
    return "staging";
  }

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "staging";
  }

  const isStagingHost = STAGING_HOST_SUFFIXES.some(
    (suffix) => hostname.endsWith(suffix) && hostname.length > suffix.length
  );

  return isStagingHost ? "staging" : "live";
}

/**
 * Stably partitions projects so "staging" websites always appear before "live"
 * websites, preserving the original relative order within each group.
 */
export function sortWebsitesByStatus<
  T extends { url: string; statusOverride?: WebsiteStatusOverride }
>(projects: readonly T[]): T[] {
  const staging: T[] = [];
  const live: T[] = [];

  for (const project of projects) {
    if (getWebsiteStatus(project.url, project.statusOverride) === "staging") {
      staging.push(project);
    } else {
      live.push(project);
    }
  }

  return [...staging, ...live];
}
