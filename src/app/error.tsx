"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" tabIndex={-1} className="error-page">
      <div className="container">
        <span className="eyebrow text-pink">AN UNEXPECTED INTERRUPTION</span>
        <h1>
          Let’s give that
          <br />
          <em>another try.</em>
        </h1>
        <p>
          Something interrupted this page. You can try again or return to the
          homepage.
        </p>
        <div className="button-row">
          <button className="button button-pink" onClick={reset}>
            Try again
          </button>
          <Link className="button button-outline" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
