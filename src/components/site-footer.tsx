import { Arrow } from "./ui/icon";
import { profile } from "@/content/portfolio";

export function SiteFooter({ detail = false }: { detail?: boolean }) {
  return (
    <footer className={`site-footer ${detail ? "footer-light" : ""}`}>
      <div className="container footer-inner">
        <a href={detail ? "/" : "#home"} className="footer-signature">
          {profile.name}
          <span>.</span>
        </a>
        <p>Analytical mind. Creative spirit.</p>
        <a href={detail ? "/#home" : "#home"} className="back-to-top">
          Back to top <Arrow direction="up-right" />
        </a>
      </div>
    </footer>
  );
}
