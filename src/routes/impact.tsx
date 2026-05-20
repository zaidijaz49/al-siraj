import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { impactMetrics } from "@/data/site";
import { Download, ShieldCheck, Leaf, Building2, FileText } from "lucide-react";
import CountUp from "react-countup";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Impact & Reports — Al-Siraj Welfare Foundation" },
      { name: "description", content: "Audited financials, governance, and a transparent record of impact for FY2025." },
    ],
  }),
  component: ImpactPage,
});

function ImpactPage() {
  return (
    <>
      <section className="bg-brand-dark text-brand-foreground pt-20 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70 mb-3">Impact & Reports</div>
          <h1 className="text-4xl md:text-6xl font-bold max-w-3xl mx-auto">Accountability you can measure.</h1>
          <p className="mt-5 max-w-2xl mx-auto text-white/80">Audited results from FY2025 — every rupee accounted for, every program reviewed.</p>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {impactMetrics.map((m) => (
            <Card key={m.label} className="p-7 rounded-2xl">
              <div className="text-3xl md:text-4xl font-bold font-display text-brand">
                {m.prefix}<CountUp end={m.value} decimals={m.decimals ?? 0} duration={2.5} enableScrollSpy scrollSpyOnce />{m.suffix}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{m.label}</div>
              <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-brand" style={{ width: `${Math.min(100, m.value > 10 ? 90 : m.value * 18)}%` }} />
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-soft-gradient" eyebrow="Annual Report" title="FY2025 Annual Report" subtitle="Full programmatic, financial, and governance disclosure for the year.">
        <Card className="p-8 md:p-12 rounded-3xl grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <FileText className="size-10 text-brand mb-4" />
            <h3 className="text-2xl font-bold text-foreground">Al-Siraj Welfare Foundation — Annual Report 2025</h3>
            <p className="mt-3 text-muted-foreground">Includes audited financial statements, board governance summary, and program-level impact narratives.</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {["Clean Audit", "Shariah-Compliant", "SDG-Aligned"].map((b) => (
                <span key={b} className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-soft text-brand-dark">{b}</span>
              ))}
            </div>
          </div>
          <Button size="lg" className="rounded-full bg-brand text-brand-foreground hover:bg-brand-dark px-7 h-12 shadow-soft">
            <Download className="size-4" /> Download PDF
          </Button>
        </Card>
      </Section>

      <Section eyebrow="Governance" title="How we stay accountable">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: ShieldCheck, title: "Independent Audit", text: "Annual third-party audits with publicly available clean opinions." },
            { icon: Leaf, title: "Ethical Investments", text: "All reserves managed under strict Shariah-compliant principles." },
            { icon: Building2, title: "Board Oversight", text: "Active governance and compliance reviewed by a multi-disciplinary board." },
          ].map((v) => (
            <Card key={v.title} className="p-7 rounded-2xl">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center mb-4"><v.icon className="size-6" /></div>
              <h3 className="text-xl font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
