import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Arrow } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <>
      <SiteHeader detail />
      <main id="main-content" className="error-page">
        <div className="container">
          <span className="eyebrow text-pink">404 / AN UNEXPLORED PATH</span>
          <h1>
            This pattern leads
            <br />
            <em>somewhere else.</em>
          </h1>
          <p>
            The page you’re looking for isn’t here. There’s still plenty to
            explore.
          </p>
          <Link className="button button-pink" href="/">
            Back to home <Arrow />
          </Link>
        </div>
      </main>
      <SiteFooter detail />
    </>
  );
}
