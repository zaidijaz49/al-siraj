import { useEffect, useState } from "react";
import { ArrowUp, Heart } from "lucide-react";

export function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-24 md:bottom-6 right-4 z-40 size-11 rounded-full bg-brand text-brand-foreground shadow-soft grid place-items-center transition-all ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="size-5" />
      </button>
      <a
        href="#donate"
        className="md:hidden fixed bottom-4 inset-x-4 z-40 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-brand text-brand-foreground font-semibold shadow-soft"
      >
        <Heart className="size-4" /> Donate Now
      </a>
    </>
  );
}