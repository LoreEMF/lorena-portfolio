import Link from "next/link";
import { Arrow } from "./ui/icon";
import { profile } from "@/content/portfolio";

export function SiteFooter({ detail = false }: { detail?: boolean }) {
  const FooterLink = detail ? Link : "a";
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <FooterLink href={detail ? "/" : "#home"} className="footer-signature">
          {profile.name}
          <span>.</span>
        </FooterLink>
        <p>Analytical mind. Creative spirit.</p>
        <FooterLink href={detail ? "/#home" : "#home"} className="back-to-top">
          Back to top <Arrow direction="up-right" />
        </FooterLink>
      </div>
    </footer>
  );
}
