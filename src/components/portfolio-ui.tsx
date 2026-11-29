import Link from "next/link";
import { ArrowUpRight, Download, Mail, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cvPath } from "@/config/site";
import { profile } from "@/data/profile";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className ? `container-shell ${className}` : "container-shell"}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  href,
  linkLabel,
}: {
  label?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        {label && (
          <p className="eyebrow">
            <span />
            {label}
          </p>
        )}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="text-link">
          {linkLabel}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="page-heading">
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="icon-tile" aria-hidden="true">
      <Icon size={21} strokeWidth={1.7} />
    </span>
  );
}

export function CVLink({
  className = "button button-outline",
}: {
  className?: string;
}) {
  if (!cvPath) return null;
  return (
    <a className={className} href={cvPath} download>
      <Download size={17} />
      Download CV
    </a>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7.5v.1M12 17v-7m0 3a2.4 2.4 0 0 1 4.8 0v4" />
    </svg>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a
        href={profile.linkedin.href}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn profile"
        title="LinkedIn"
      >
        <LinkedInIcon />
      </a>
      <a
        href={`mailto:${profile.email}`}
        aria-label="Email Kurcy Tua"
        title="Email"
      >
        <Mail size={18} />
      </a>
    </div>
  );
}

export function ScientificTitle({ title }: { title: string }) {
  return title
    .split(/(Tenualosa ilisha|kiss1ra|Daphnia)/g)
    .map((part, index) =>
      /^(Tenualosa ilisha|kiss1ra|Daphnia)$/.test(part) ? (
        <i key={index}>{part}</i>
      ) : (
        part
      ),
    );
}
