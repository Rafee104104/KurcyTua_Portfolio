"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatedButton, LottieIllustration } from "@/components/interactive";
import { Input } from "@/components/ui/input";
import { contactSchema, emailDraft, type ContactValues } from "./schema";

type ContactResult = {
  type: "sent" | "error" | "draft";
  message: string;
  draft?: string;
};

export function ContactForm({
  directSend,
  email,
}: {
  directSend: boolean;
  email: string;
}) {
  const [result, setResult] = useState<ContactResult>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organization: "",
      subject: "",
      message: "",
      website: "",
    },
  });
  const fields = [
    {
      name: "name",
      label: "Full name",
      type: "text",
      placeholder: "Your name",
      autocomplete: "name",
      max: 100,
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      autocomplete: "email",
      max: 254,
    },
    {
      name: "organization",
      label: "Organization",
      type: "text",
      placeholder: "University or company",
      autocomplete: "organization",
      max: 140,
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
      placeholder: "What are you reaching out about?",
      autocomplete: "off",
      max: 140,
    },
  ] as const;

  async function submit(values: ContactValues) {
    const draft = emailDraft(email, values);
    if (!directSend) {
      setResult({
        type: "draft",
        message: "Your draft is ready to open in your email app.",
        draft,
      });
      return;
    }
    setResult(undefined);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok && (await response.json()).sent === true) {
        setResult({ type: "sent", message: "Your message was sent." });
        reset();
        return;
      }
      setResult({
        type: "error",
        message:
          response.status === 429
            ? "Too many messages. Please wait a few minutes or use your email app."
            : "Your message couldn’t be sent. Try again or use your email app.",
        draft,
      });
    } catch {
      setResult({
        type: "error",
        message:
          "Your message couldn’t be sent. Check your connection or use your email app.",
        draft,
      });
    }
  }

  return (
    <form
      className="contact-form panel"
      noValidate
      onSubmit={handleSubmit(submit, () => setResult(undefined))}
    >
      <div className="form-grid">
        {fields.map(({ name, label, type, placeholder, autocomplete, max }) => (
          <div className="form-field" key={name}>
            <label htmlFor={`contact-${name}`}>
              {label}
              {name === "organization" && <small>optional</small>}
            </label>
            <Input
              id={`contact-${name}`}
              className="input-field"
              type={type}
              placeholder={placeholder}
              autoComplete={autocomplete}
              maxLength={max}
              required={name !== "organization"}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={
                errors[name] ? `contact-error-${name}` : undefined
              }
              {...register(name)}
            />
            {errors[name] && (
              <p id={`contact-error-${name}`} className="form-error">
                {errors[name].message}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          className="input-field"
          placeholder="Tell me a little about your inquiry."
          rows={5}
          maxLength={3000}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-error-message" : undefined
          }
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-error-message" className="form-error">
            {errors.message.message}
          </p>
        )}
      </div>
      <div hidden>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <AnimatedButton>
        <button
          type="submit"
          className="button button-primary"
          disabled={isSubmitting}
        >
          {directSend ? <Send size={17} /> : <Mail size={17} />}
          {isSubmitting
            ? "Sending…"
            : directSend
              ? "Send message"
              : "Prepare email draft"}
        </button>
      </AnimatedButton>
      {result && (
        <div
          className={`form-result form-result-${result.type}`}
          role={result.type === "error" ? "alert" : "status"}
        >
          {result.type === "sent" && (
            <LottieIllustration src="/animations/sent.json">
              <Check size={20} />
            </LottieIllustration>
          )}
          <p>{result.message}</p>
          {result.draft && (
            <a className="text-link" href={result.draft}>
              Open email draft
            </a>
          )}
        </div>
      )}
    </form>
  );
}
