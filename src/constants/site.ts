// Kept apart from constants/index.ts so the client-side Navbar
// does not pull all project data and icons into its bundle.
export const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const site = {
  name: "Tomasz Nilipiuk",
  cv: "/resume.pdf",
  email: "tnil1143@gmail.com",
  github: "https://github.com/nil1143",
  linkedin: "https://www.linkedin.com/in/tomasz-nilipiuk-b5b88a239/",
};
