import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { phone } from "@/config/site";
import { CopyButton } from "@/components/interactive";
import { LinkedInIcon } from "@/components/portfolio-ui";
import { ContactForm } from "./contact-form";
import { ContactFormSlot } from "./contact-form-slot";
import { mailConfig } from "./mail";

export function ContactSection({ deferForm = false }: { deferForm?: boolean }) {
  const Form = deferForm ? ContactFormSlot : ContactForm;
  return (
    <div className="contact-grid">
      <div className="contact-details">
        <div>
          <Mail size={21} />
          <span>
            <small>Email</small>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
        </div>
        <div>
          <LinkedInIcon size={21} />
          <span>
            <small>LinkedIn</small>
            <a href={profile.linkedin.href} target="_blank" rel="noreferrer">
              {profile.name}
            </a>
          </span>
        </div>
        <div>
          <MapPin size={21} />
          <span>
            <small>Based in</small>
            {profile.location}
          </span>
        </div>
        {phone && (
          <div>
            <Phone size={21} />
            <span>
              <small>Phone</small>
              <a href={phone.href}>{phone.display}</a>
            </span>
          </div>
        )}
        <CopyButton label="Copy email" value={profile.email} />
      </div>
      <Form directSend={Boolean(mailConfig())} email={profile.email} />
    </div>
  );
}
