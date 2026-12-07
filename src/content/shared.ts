import type { SocialLink } from "./types";

export const RESUME_URL = "/resume-ru.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/alexandr-pisanko";
export const EMAIL = "avpisanko@outlook.com";

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: LINKEDIN_URL, icon: "linkedin" },
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail" },
];
