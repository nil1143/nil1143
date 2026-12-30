"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { ModeSwitcher } from "./mode-switcher";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { navLinks, site } from "@/constants/site";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const pathname = usePathname();

  const linkProps = (href: string) => {
    const isCurrent = pathname === href;
    const isInSection = isCurrent || pathname.startsWith(`${href}/`);

    return {
      href,
      "aria-current": isCurrent ? ("page" as const) : undefined,
      className: cn(
        "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
        isInSection ? "text-primary" : "text-muted-foreground"
      ),
    };
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-semibold">
          {site.name}
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ label, href }) => (
              <Link key={href} {...linkProps(href)}>
                {label}
              </Link>
            ))}
          </nav>

          <Button asChild variant="outline" className="hidden md:inline-flex">
            <a href={site.cv} target="_blank" rel="noopener noreferrer">
              CV
            </a>
          </Button>

          <ModeSwitcher />

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-2">
                {navLinks.map(({ label, href }) => (
                  <SheetClose key={href} asChild>
                    <Link {...linkProps(href)}>{label}</Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a
                    {...linkProps(site.cv)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CV
                  </a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
