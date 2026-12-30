import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/constants/site";

const links = [
  { label: "GitHub", href: site.github, icon: Github },
  { label: "LinkedIn", href: site.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
];

const Footer = () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
      <p>© {site.name}</p>
      <ul className="flex gap-6">
        {links.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              className="flex items-center gap-2 py-1 transition-colors hover:text-foreground"
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
