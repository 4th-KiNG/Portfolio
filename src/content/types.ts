export type SocialIconName = "linkedin" | "mail";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
}

export interface NavLink {
  num: string;
  label: string;
  href: string;
}

export interface StackGroup {
  title: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  site?: string;
  bullets: string[];
  stack: string[];
}

export interface Content {
  meta: { title: string; description: string };
  profile: {
    name: string;
    role: string;
    location: string;
    heroIntro: string;
    heroLines: string[];
    heroText: string;
  };
  nav: NavLink[];
  about: { paragraphs: string[] };
  education: {
    paragraphs: string[];
    paperLabel: string;
    reviewLabel: string;
  };
  stack: StackGroup[];
  experience: Experience[];
  contact: {
    heading: string;
    text: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    success: string;
    errorFields: string;
    errorEmail: string;
    errorSend: string;
  };
  ui: {
    resume: string;
    openMenu: string;
    closeMenu: string;
    toTop: string;
    mainNav: string;
    workplaces: string;
    builtWith: string;
    switchLocale: string;
    heroCta: string;
  };
  sections: {
    about: string;
    stack: string;
    experience: string;
    education: string;
    contact: string;
  };
}
