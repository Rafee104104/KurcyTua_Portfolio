import type { NavigationItem } from "./types";

export const navigation: readonly NavigationItem[] = [
  {
    href: "/",
    label: "Home",
    description: "The professional portfolio of Kurcy Tua.",
    primary: true,
  },
  {
    href: "/about",
    label: "About",
    description:
      "Academic background, research motivation, and career interests.",
    primary: true,
  },
  {
    href: "/education",
    label: "Education",
    description:
      "Graduate and undergraduate studies in genetic engineering and biotechnology.",
    primary: true,
  },
  {
    href: "/research",
    label: "Research",
    description: "Graduate thesis, academic projects, and research interests.",
    primary: true,
  },
  {
    href: "/skills",
    label: "Skills",
    description:
      "Laboratory, data analysis, and scientific communication skills.",
    primary: true,
  },
  {
    href: "/publications",
    label: "Publications",
    description: "Conference poster and academic outputs.",
    primary: true,
  },
  {
    href: "/certifications",
    label: "Certifications",
    description: "Degree credential, conference record, and training.",
    primary: false,
  },
  {
    href: "/leadership",
    label: "Leadership",
    description: "Organizational experience at SUST.",
    primary: false,
  },
  {
    href: "/contact",
    label: "Contact",
    description:
      "Get in touch about research collaborations and career opportunities.",
    primary: true,
  },
];
