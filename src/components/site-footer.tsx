import { SectionLink } from "@/components/section-link";
import Link from "next/link";
import { Arrow } from "./ui/icon";
import { profile } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-signature">
          {profile.name}
          <span>.</span>
        </Link>
        <p>Analytical mind. Creative spirit.</p>
        <SectionLink href="#top" className="back-to-top">
          Back to top <Arrow direction="up" />
        </SectionLink>
      </div>
    </footer>
  );
}
