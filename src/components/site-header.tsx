"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { displayName, legacyAnchors, navigation } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { Arrow, ThemeIcon } from "./ui/icon";

const desktopQuery = "(min-width: 47.5rem)";

export function SiteHeader({ projectPaths }: { projectPaths: string[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const previousPath = useRef(pathname);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const contact = useRef<HTMLAnchorElement>(null);
  const theme = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const active = projectPaths.includes(pathname) ? "/projects" : pathname;

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      const target = document.getElementById(
        location.hash.slice(1) || "main-content",
      );
      target?.focus({ preventScroll: true });
    }
    if (pathname !== "/") return;
    // Same-document edits of an old bookmark don't rerun the head script.
    let nativeEntry: string | undefined;
    const migrate = ({ oldURL, newURL }: HashChangeEvent) => {
      if (location.pathname !== "/") return;
      const target = legacyAnchors[location.hash];
      if (!target) {
        nativeEntry = history.state === null ? newURL : undefined;
        return;
      }
      const href = target.join(location.search);
      // Back cannot restore Home through the router from a manually typed
      // fragment with no history state. Let the browser restore that document.
      if (oldURL === nativeEntry && target[0] !== "/") location.replace(href);
      else router.replace(href);
      nativeEntry = undefined;
    };
    window.addEventListener("hashchange", migrate);
    return () => window.removeEventListener("hashchange", migrate);
  }, [pathname, router]);

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    let small = false;
    const update = () => {
      // Separate thresholds keep small scroll reversals from toggling the bar.
      const next = desktop.matches && window.scrollY > (small ? 24 : 96);
      if (small === next) return;
      small = next;
      if (small && contact.current === document.activeElement) {
        theme.current?.focus({ preventScroll: true });
      }
      setCompact(small);
    };
    const resize = () => {
      if (desktop.matches) setOpen(false);
      update();
    };
    update();
    desktop.addEventListener("change", resize);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      desktop.removeEventListener("change", resize);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        menu.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("popstate", close);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      data-compact={compact}
      onBlur={({ currentTarget, target, relatedTarget }) => {
        if (relatedTarget) {
          if (!currentTarget.contains(relatedTarget)) setOpen(false);
          return;
        }
        // CSS can blur a hidden control before the media query change fires.
        const desktop = window.matchMedia(desktopQuery).matches;
        if (
          desktop &&
          (target === menu.current || target.closest(".mobile-nav"))
        ) {
          const nav = currentTarget.querySelector(".desktop-nav");
          const href = target.getAttribute("href");
          const link = nav?.querySelector<HTMLAnchorElement>(
            href ? `a[href="${href}"]` : "a[aria-current]",
          );
          (link ?? nav?.querySelector("a"))?.focus({ preventScroll: true });
        } else if (
          !desktop &&
          (target === contact.current || target.closest(".desktop-nav"))
        ) {
          menu.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div className="header-inner">
        <Link href="/" onClick={() => setOpen(false)} className="wordmark">
          L<span>.</span>
          <span className="sr-only"> {displayName} — home</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={active === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            ref={theme}
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
          >
            <span className="to-sand">
              <ThemeIcon sun />
              <span className="sr-only">Switch to Sand</span>
            </span>
            <span className="to-midnight">
              <ThemeIcon />
              <span className="sr-only">Switch to Midnight</span>
            </span>
          </button>

          <Link
            ref={contact}
            href="/contact"
            className="header-contact"
            hidden={compact}
          >
            Let’s talk <Arrow direction="up-right" />
          </Link>
          <button
            ref={menu}
            id="menu-toggle"
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navigation.map(({ label, href }, index) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={active === href ? "page" : undefined}
          >
            <span aria-hidden="true">0{index + 1}</span>
            {label}
            <Arrow />
          </Link>
        ))}
      </nav>
    </header>
  );
}
