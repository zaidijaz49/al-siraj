/* eslint-disable prettier/prettier */
// eslint-disable-next-line prettier/prettier
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

// eslint-disable-next-line prettier/prettier
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/impact", label: "Impact" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="size-9 rounded-xl bg-hero-gradient grid place-items-center text-brand-foreground font-bold shadow-soft">
            A
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base text-foreground">Al-Siraj</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Welfare Foundation</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-brand transition-colors"
              activeProps={{ className: "text-brand font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild className="bg-brand text-brand-foreground hover:bg-brand-dark rounded-full shadow-soft">
            <a href="#donate"><Heart className="size-4" /> Donate</a>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden inline-flex items-center justify-center size-10 rounded-md text-foreground hover:bg-accent"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur animate-fade-up">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:bg-accent"
                activeProps={{ className: "text-brand font-semibold bg-accent" }}
              >
                {l.label}
              </Link>
            ))}
            <Button asChild className="mt-2 bg-brand text-brand-foreground hover:bg-brand-dark rounded-full">
              <a href="#donate"><Heart className="size-4" /> Donate Now</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
