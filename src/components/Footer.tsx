/* eslint-disable prettier/prettier */
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-foreground/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-10 rounded-xl bg-brand grid place-items-center text-brand-foreground font-bold">
              A
            </div>
            <div>
              <div className="font-display font-bold text-lg text-white">Al-Siraj</div>
              <div className="text-[10px] uppercase tracking-widest text-white/60">
                Welfare Foundation
              </div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Empowering communities across Pakistan through accessible education, healthcare, and
            ethical development since 2012.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="size-9 grid place-items-center rounded-full bg-white/10 hover:bg-brand transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Home"],
              ["/about", "About Us"],
              ["/programs", "Our Programs"],
              ["/impact", "Impact & Reports"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-white/70 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Programs</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Al-Fatima Grammar School</li>
            <li>Bakhtawar Girls College</li>
            <li>Fatima-Tu-Zahra Dispensary</li>
            <li>Girls Hostel</li>
            <li>Vocational & IT Training</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Stay Connected</h4>
          <ul className="space-y-2 text-sm text-white/70 mb-4">
            <li className="flex gap-2">
              <MapPin className="size-4 mt-0.5 shrink-0" /> 17-Abid Majeed Road, Lahore Cantt
            </li>
            <li className="flex gap-2">
              <Phone className="size-4 mt-0.5 shrink-0" /> 042-36316430-31
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 mt-0.5 shrink-0" /> alsirajwelfarefoundation@gmail.com
            </li>
          </ul>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input
              placeholder="Your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
            />
            <Button type="submit" className="bg-brand hover:bg-brand/90 shrink-0">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-white/60 flex flex-col md:flex-row justify-between gap-2">
          <p>© 2026 Al-Siraj Welfare Foundation. All Rights Reserved.</p>
          <p>Built with compassion for a better tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
