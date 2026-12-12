import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const dark = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        dark ? "bg-transparent" : "border-b border-border bg-background/85 shadow-soft backdrop-blur-lg",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy font-display text-sm font-bold text-navy-foreground ring-1 ring-sky/40">
            R<span className="text-sky">F</span>
          </span>
          <span className={cn("font-display font-semibold", dark ? "text-navy-foreground" : "text-foreground")}>
            {profile.name}
          </span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active === id
                    ? dark ? "bg-navy-foreground/10 text-navy-foreground" : "bg-accent text-accent-foreground"
                    : dark ? "text-navy-foreground/70 hover:text-navy-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={cn("rounded-lg p-2 lg:hidden", dark ? "text-navy-foreground" : "text-foreground")}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border bg-background px-5 pb-5 pt-2 lg:hidden">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-3 text-base font-medium",
                  active === id ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-muted",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
