"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";

const ContactForm = dynamic(
  () => import("./contact-form").then((module) => module.ContactForm),
  { ssr: false },
);

export function ContactFormSlot({
  directSend,
  email,
}: {
  directSend: boolean;
  email: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(ref, {
    once: true,
    margin: "0px 0px 350px 0px",
  });
  return (
    <div ref={ref} className="contact-form-slot">
      {nearViewport && <ContactForm directSend={directSend} email={email} />}
    </div>
  );
}
