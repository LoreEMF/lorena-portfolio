"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site";
import { profile } from "@/content/portfolio";
import { Arrow } from "./ui/icon";

export function SiteHeader({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(detail ? "projects" : "home");

  useEffect(() => {
    if (detail) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    navigation.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [detail]);

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 600px)");
    const onResize = () => {
      if (!mobile.matches) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    mobile.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      mobile.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const href = (id: string) => (detail ? `/#${id}` : `#${id}`);
  return (
    <header className={`site-header ${detail ? "site-header-light" : ""}`}>
      <div className="header-inner container">
        <Link
          href={detail ? "/" : "#home"}
          onClick={() => setOpen(false)}
          className="wordmark"
          aria-label={`${profile.name} — home`}
        >
          L<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, id }) => (
            <a
              key={id}
              href={href(id)}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={href("contact")}
          className="header-contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk <Arrow direction="up-right" />
        </a>
        <button
          id="menu-toggle"
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span className={open ? "is-open" : ""} />
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navigation.map(({ label, id }, index) => (
          <a
            key={id}
            href={href(id)}
            onClick={() => setOpen(false)}
            aria-current={active === id ? "location" : undefined}
          >
            <span>0{index + 1}</span>
            {label}
            <Arrow />
          </a>
        ))}
      </nav>
    </header>
  );
}
