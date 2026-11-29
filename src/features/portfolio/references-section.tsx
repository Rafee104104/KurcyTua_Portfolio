import { Mail, Phone } from "lucide-react";
import { SectionHeading } from "@/components/portfolio-ui";
import { profile } from "@/data/profile";

const references = [
  {
    name: "Dr. Md. Abdullah Al Mamun",
    role: "Professor & Head",
    email: "mamamun-geb@sust.edu",
    phone: "+8801714516919",
    phoneHref: "+8801714516919",
  },
  {
    name: "Dr. Md. Faruque Miah",
    role: "Dean, Life Sciences",
    email: "faruque-btc@sust.edu",
    phone: "01712865321",
    phoneHref: "+8801712865321",
  },
] as const;

export function ReferencesSection({ className }: { className: string }) {
  return (
    <section className={className} id="references" aria-label="References">
      <SectionHeading title="References" />
      <div className="references-grid">
        {references.map(({ name, role, email, phone, phoneHref }) => (
          <article className="reference-card panel" key={email}>
            <h3>{name}</h3>
            <p>{role}</p>
            <p>{profile.university}</p>
            <div className="reference-links">
              <a className="text-link" href={`mailto:${email}`}>
                <Mail size={16} aria-hidden="true" />
                <span>{email}</span>
              </a>
              <a className="text-link" href={`tel:${phoneHref}`}>
                <Phone size={16} aria-hidden="true" />
                <span>{phone}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
