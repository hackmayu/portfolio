export const site = {
  name: "Mayur Jalan",
  role: "Electronics & Communication Engineering",
  tagline: "Hardware × Software × Intelligence",
  url: "https://mayurjalan.vercel.app",
  email: "mjalan98@gmail.com",
  phone: "+91 62054 76774",
  /** E.164 for tel: links */
  phoneTel: "+916205476774",
  identity: "ECE '27 · Hardware × Software × AI",
} as const;

export const links = {
  github: "https://github.com/hackmayu",
  linkedin: "https://www.linkedin.com/in/mayur-jalan-2bb667281",
  codolio: "https://codolio.com/profile/0r3HeHQi",
  leetcode: "https://leetcode.com/u/mjalan/",
  instagram: "https://www.instagram.com/mjalan__65/",
  email: "mailto:mjalan98@gmail.com",
  phone: "tel:+916205476774",
} as const;

export const resumes = {
  core: "/resume/Mayur-Jalan-Resume-Core-VLSI.pdf",
  embedded: "/resume/Mayur-Jalan-Resume-Embedded-Systems.pdf",
  software: "/resume/Mayur-Jalan-Resume-Software-AI.pdf",
} as const;

/** Order mirrors the order these sections appear on the page. */
export const nav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Practice", href: "/#practice" },
  { label: "Recognition", href: "/#credentials" },
  { label: "Resume", href: "/#resume" },
] as const;
