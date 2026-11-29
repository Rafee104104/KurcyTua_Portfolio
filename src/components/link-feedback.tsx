"use client";

import { useLinkStatus } from "next/link";

export function LinkFeedback() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={pending ? "link-feedback is-pending" : "link-feedback"}
    />
  );
}
