import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { programs } from "@/data/site";
import { ArrowRight, Heart } from "lucide-react";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Our Programs — Al-Siraj Welfare Foundation" },
      { name: "description", content: "Education, healthcare, and community development programs serving underserved families across Pakistan." },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <>
      <section className="bg-soft-gradient pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-3">Our Programs</div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground max-w-3xl mx-auto">Holistic care across education, health, and livelihood.</h1>
          <p className="mt-5 max-w-2xl mx-auto text-muted-foreground">Three pillars working together to lift entire communities — sustainably and accountably.</p>
        </div>
      </section>

      <Section>
        <div className="space-y-16">
          {programs.map((p, idx) => (
            <div key={p.category} className={`grid lg:grid-cols-2 gap-10 items-center ${idx % 2 ? "lg:[&>img]:order-2" : ""}`}>
              <img src={p.image} alt={p.category} width={1280} height={896} loading="lazy" className="rounded-3xl shadow-soft object-cover aspect-[4/3]" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-brand mb-2">Pillar {idx + 1}</div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">{p.category}</h2>
                <p className="mt-4 text-foreground/85 leading-relaxed">{p.description}</p>
                <ul className="mt-6 space-y-3">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <div className="size-6 rounded-full bg-brand-soft text-brand grid place-items-center text-xs shrink-0 mt-0.5">✓</div>
                      <span className="text-foreground/85">{i}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 rounded-full"><Link to="/contact">Get involved <ArrowRight className="size-4" /></Link></Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand text-brand-foreground text-center" >
        <h2 className="text-3xl md:text-4xl font-bold font-display">Sponsor a program, change a life.</h2>
        <p className="mt-3 text-brand-foreground/80 max-w-xl mx-auto">Every contribution funds a real student, patient, or family — with full transparency.</p>
        <Button size="lg" className="mt-6 rounded-full bg-white text-brand-dark hover:bg-white/90"><Heart className="size-4" /> Donate Now</Button>
      </Section>
    </>
  );
}
