import { SectionLink } from "@/components/section-link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { RevealController } from "@/components/reveal";
import { projects } from "@/content/portfolio";
import { themeScript } from "@/lib/theme";
import {
  displayName,
  getSiteUrl,
  legacyBookmarkScript,
  portfolioTitle,
  siteDescription,
} from "@/lib/site";
import "./globals.css";

const serif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  title: { default: portfolioTitle, template: `%s — ${displayName}` },
  description: siteDescription,
  applicationName: "Creative Intelligence",
  openGraph: {
    title: portfolioTitle,
    description: siteDescription,
    type: "website",
    locale: "en_GB",
    siteName: portfolioTitle,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: siteDescription,
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="midnight"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: legacyBookmarkScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" tabIndex={-1}>
        <SectionLink className="skip-link" href="#main-content">
          Skip to content
        </SectionLink>
        <SiteHeader
          projectPaths={projects.map(({ slug }) => `/projects/${slug}`)}
        />
        <RevealController />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
