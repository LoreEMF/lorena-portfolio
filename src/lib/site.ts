import type { Metadata } from "next";
import { profile } from "@/content/portfolio";

export const displayName = profile.fullName ?? profile.name;
export const portfolioTitle = `${displayName} — Creative Intelligence`;
export const siteDescription = `${displayName}’s portfolio: Data Science, AI Engineering and creative problem solving. Explore the project studies.`;

export function getSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

// Both migrations insert the original search string between these two parts.
export const legacyAnchors: Record<string, [path: string, fragment: string]> = {
  "#home": ["/", ""],
  "#about": ["/about", ""],
  "#skills": ["/about", "#skills"],
  "#projects": ["/projects", ""],
  "#contact": ["/contact", ""],
};

// An initial fragment never reaches the server. Resolve old bookmarks before paint.
export const legacyBookmarkScript = `(() => {
  if (location.pathname !== "/") return;
  const target = ${JSON.stringify(legacyAnchors)}[location.hash];
  if (!target) return;
  const href = target.join(location.search);
  if (target[0] === "/") history.replaceState(history.state, "", href);
  else location.replace(href);
})();`;

export function pageMetadata(
  path: (typeof navigation)[number]["href"],
  title: string,
  description: string,
): Metadata {
  const fullTitle = `${title} — ${displayName}`;
  const site = getSiteUrl();
  return {
    title,
    description,
    ...(site && { alternates: { canonical: path } }),
    openGraph: {
      title: fullTitle,
      description,
      siteName: portfolioTitle,
      type: "website",
      locale: "en_GB",
      ...(site && { url: new URL(path, site) }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
