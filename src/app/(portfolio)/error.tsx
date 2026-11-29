"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="container-shell inner-page">
      <h1>This page couldn’t load</h1>
      <p>Please try again or return to the portfolio.</p>
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="button button-outline">
          Home
        </Link>
      </div>
    </div>
  );
}
