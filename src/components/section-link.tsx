"use client";

import Link from "next/link";

// Keep fragment changes in the App Router so Back restores the right page.
export function SectionLink({
  href,
  children,
  className,
}: {
  href: `#${string}`;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      onNavigate={(event) => {
        const target = document.getElementById(href.slice(1));
        if (!target) return;

        target.focus({ preventScroll: true });
        // The router only forces a fragment scroll when the hash changes.
        if (window.location.hash === href) {
          event.preventDefault();
          target.scrollIntoView();
        }
      }}
    >
      {children}
    </Link>
  );
}
