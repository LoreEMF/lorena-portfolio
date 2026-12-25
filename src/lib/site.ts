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
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];
