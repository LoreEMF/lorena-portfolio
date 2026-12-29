import Link from "next/link";
import { Arrow } from "@/components/ui/icon";

export const metadata = {
  title: "Page not found",
  description:
    "This page could not be found. Return home to explore the portfolio.",
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="error-page">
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
  );
}
