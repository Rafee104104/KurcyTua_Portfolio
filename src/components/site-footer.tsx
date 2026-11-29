import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { Brand } from "./site-header";
import { Container, SocialLinks } from "./portfolio-ui";

export function SiteFooter() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div>
            <Brand />
            <p>{profile.field}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation
              .filter((item) => item.href !== "/")
              .map(({ href, label }) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
          </nav>
          <SocialLinks />
        </div>
        <div className="footer-end">
          <p>
            © {year} {profile.name}
          </p>
          <a href="#top" className="text-link">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
