import type { ReactNode } from "react";
import { CVLink } from "@/components/portfolio-ui";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader
        cv={<CVLink className="button button-outline button-small header-cv" />}
      />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
