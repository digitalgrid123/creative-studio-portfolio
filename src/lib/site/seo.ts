import "server-only";

export const SITE_NAME = "Harrive";
export const OG_IMAGE = {
  url: "/harrive-share.webp",
  width: 1200,
  height: 630,
  alt: "Harrive creative studio",
};
export const SITE_TAGLINE = "The Creative Studio Engineering the Future of Digital";

// Public canonical origin. Set SITE_URL in production; falls back to the auth URL, then localhost.
export function siteUrl() {
  const raw = process.env.SITE_URL || process.env.BETTER_AUTH_URL || "http://localhost:3000";
  return new URL(raw).origin;
}

export const absolute = (path: string) => new URL(path, siteUrl()).toString();

/** Plain-text snippet for meta descriptions: no tags, collapsed whitespace, cut on a word boundary. */
export function snippet(text: string, max = 158) {
  const clean = text
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

/** JSON-LD safe for inlining in a script tag: "<" is escaped so content can never close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
