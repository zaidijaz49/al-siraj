/* eslint-disable prettier/prettier */
import { ReactNode } from "react";

export function Section({
  id, className = "", children, eyebrow, title, subtitle, center = false,
}: {
  id?: string; className?: string; children: ReactNode;
  eyebrow?: string; title?: string; subtitle?: string; center?: boolean;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {(eyebrow || title || subtitle) && (
          <div className={`max-w-2xl mb-12 ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-3">
                <span className="inline-block w-6 h-px bg-brand" /> {eyebrow}
              </div>
            )}
            {title && <h2 className="text-3xl md:text-5xl font-bold text-foreground">{title}</h2>}
            {subtitle && <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
