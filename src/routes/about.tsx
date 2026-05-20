import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { team, stats } from "@/data/site";
import about from "@/assets/about.jpg";
import { ArrowRight, ShieldCheck, Leaf, Building2 } from "lucide-react";
import CountUp from "react-countup";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Al-Siraj Welfare Foundation" },
      { name: "description", content: "Established in 2012, Al-Siraj Welfare Foundation bridges Pakistan's socio-economic divide through education, healthcare, and ethical development." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-soft-gradient pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-3">About Us</div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground max-w-3xl mx-auto">Building a compassionate, equitable Pakistan since 2012.</h1>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <img src={about} alt="Our team and community" width={1280} height={1024} loading="lazy" className="rounded-3xl shadow-soft object-cover aspect-[4/3]" />
          <div className="space-y-5 text-foreground/85 leading-relaxed">
            <p className="text-lg">Established in 2012, Al-Siraj Welfare Foundation is dedicated to bridging the socio-economic divide in Pakistan through accessible education, healthcare services, girls' empowerment, and vocational training.</p>
            <p>We work directly with families and partner institutions to ensure that children — especially girls — get the schooling, safety, and skills they need to lead dignified lives.</p>
            <p>Our approach is rooted in transparency, Shariah-compliant stewardship, and measurable outcomes. Every program is independently audited and every donor receives a full account of impact.</p>
            <Button asChild className="rounded-full mt-2"><Link to="/programs">Explore programs <ArrowRight className="size-4" /></Link></Button>
          </div>
        </div>
      </Section>

      <Section className="bg-soft-gradient" eyebrow="By the Numbers" title="Lives touched, futures shaped" center>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s) => (
            <Card key={s.label} className="p-6 text-center rounded-2xl">
              <div className="text-4xl font-bold font-display text-brand">
                <CountUp end={s.value} duration={2.5} enableScrollSpy scrollSpyOnce />{s.suffix}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="What we stand for" title="Our values" center>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: ShieldCheck, title: "Transparency", text: "Clean audits, public reports, and full accountability to every donor and beneficiary." },
            { icon: Leaf, title: "Ethical Stewardship", text: "Shariah-compliant investments and sustainability-focused decisions in everything we do." },
            { icon: Building2, title: "Community First", text: "We listen, partner, and serve — measuring success by the lives we help build." },
          ].map((v) => (
            <Card key={v.title} className="p-7 rounded-2xl">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center mb-4"><v.icon className="size-6" /></div>
              <h3 className="text-xl font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-soft-gradient" eyebrow="Leadership" title="Meet our team" center>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {team.map((p) => (
            <Card key={p.name} className="p-6 text-center rounded-2xl group hover:-translate-y-1 hover:shadow-soft transition-all">
              <div className="mx-auto size-20 rounded-full bg-hero-gradient text-brand-foreground grid place-items-center text-2xl font-bold font-display mb-4">
                {p.name.split(" ").map((s) => s[0]).slice(1, 3).join("")}
              </div>
              <div className="font-semibold text-foreground">{p.name}</div>
              <div className="text-sm text-brand mt-1">{p.role}</div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
