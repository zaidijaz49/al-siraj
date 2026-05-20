import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Heart, HandHeart, BookOpen, Stethoscope, Home as HomeIcon, GraduationCap, Sparkles, Download, ShieldCheck, Leaf, Building2, ArrowRight, Quote, Star } from "lucide-react";
import CountUp from "react-countup";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/Section";
import { stats, programs, impactMetrics, team, testimonials } from "@/data/site";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import cta from "@/assets/cta.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Al-Siraj Welfare Foundation — Education & Healthcare in Pakistan" },
      { name: "description", content: "Since 2012, Al-Siraj Welfare Foundation empowers communities across Pakistan with accessible education, healthcare, and ethical development." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative -mt-16 min-h-[92vh] flex items-center overflow-hidden">
        <img src={hero} alt="" width={1920} height={1280} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/85 via-brand-dark/70 to-brand/40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-32 text-white">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-6 border border-white/20">
              <Sparkles className="size-3.5" /> Serving Pakistan since 2012
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05]">
              Empowering Communities Through <span className="text-accent">Education & Healthcare</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed">
              Since 2012, Al-Siraj Welfare Foundation has been transforming lives through accessible education, healthcare, and community development across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-brand text-brand-foreground hover:bg-brand-dark rounded-full px-7 h-12 shadow-soft">
                <a href="#donate"><Heart className="size-4" /> Donate Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white/10 backdrop-blur border-white/40 text-white hover:bg-white hover:text-brand-dark">
                <a href="#volunteer"><HandHeart className="size-4" /> Become a Volunteer</a>
              </Button>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-white/40 pl-3">
                  <div className="text-2xl md:text-3xl font-bold font-display">
                    <CountUp end={s.value} duration={2.5} enableScrollSpy scrollSpyOnce />{s.suffix}
                  </div>
                  <div className="text-xs text-white/70 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="Who We Are" title="A foundation rooted in compassion and accountability">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={about} alt="Our community" width={1280} height={1024} loading="lazy" className="rounded-3xl shadow-soft object-cover aspect-[4/3]" />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-card border border-border rounded-2xl p-5 shadow-soft max-w-[220px]">
              <div className="text-3xl font-bold text-brand font-display">13+</div>
              <div className="text-xs text-muted-foreground mt-1">Years uplifting communities across Pakistan</div>
            </div>
          </div>
          <div>
            <p className="text-lg text-foreground/85 leading-relaxed">
              Established in 2012, Al-Siraj Welfare Foundation is dedicated to bridging the socio-economic divide in Pakistan through accessible education, healthcare services, girls' empowerment, and vocational training.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: ShieldCheck, text: "Clean audit opinion & full financial transparency" },
                { icon: Leaf, text: "Shariah-compliant, sustainability-focused investments" },
                { icon: Building2, text: "40 institutions supported nationwide" },
              ].map((x) => (
                <li key={x.text} className="flex gap-3">
                  <div className="size-10 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0">
                    <x.icon className="size-5" />
                  </div>
                  <div className="text-foreground/85 pt-1.5">{x.text}</div>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 rounded-full" size="lg">
              <Link to="/about">Read our story <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* VISION & MISSION */}
      <Section className="bg-soft-gradient" eyebrow="Vision & Mission" title="What drives us forward" center>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-8 border-brand/20 rounded-3xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Vision</div>
            <p className="text-lg text-foreground/85 leading-relaxed font-display">
              To build a compassionate and progressive society where accessible education, quality healthcare, and ethical community development empower individuals and uplift communities for a better future.
            </p>
          </Card>
          <Card className="p-8 bg-brand text-brand-foreground border-0 rounded-3xl shadow-soft">
            <div className="text-xs font-semibold uppercase tracking-widest text-brand-foreground/80 mb-3">Mission</div>
            <p className="text-lg leading-relaxed font-display">
              We believe that every individual deserves the opportunity to learn, grow, and thrive regardless of economic circumstances.
            </p>
          </Card>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, title: "Free & Affordable Education" },
            { icon: Stethoscope, title: "Healthcare Services" },
            { icon: HomeIcon, title: "Girls Hostel Facilities" },
            { icon: GraduationCap, title: "Vocational Training" },
          ].map((m) => (
            <Card key={m.title} className="p-6 group hover:-translate-y-1 hover:shadow-soft transition-all rounded-2xl">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center mb-4 group-hover:bg-brand group-hover:text-brand-foreground transition-colors">
                <m.icon className="size-6" />
              </div>
              <div className="font-semibold text-foreground">{m.title}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* PROGRAMS */}
      <Section id="programs" eyebrow="Our Programs" title="Holistic care for every stage of life" subtitle="From early education to vocational empowerment, we serve communities through three interconnected pillars.">
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((p) => (
            <Card key={p.category} className="overflow-hidden p-0 group rounded-3xl hover:shadow-soft transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.category} width={1280} height={896} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground">{p.category}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2 text-foreground/80"><span className="text-brand">•</span> {i}</li>
                  ))}
                </ul>
                <Link to="/programs" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2 transition-all">
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* IMPACT */}
      <Section id="impact" className="bg-brand-dark text-brand-foreground" eyebrow="Our Impact" title="Numbers that tell our story" subtitle="Audited results from FY2025 — every rupee accounted for, every life valued." center>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {impactMetrics.map((m) => (
            <div key={m.label} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur hover:bg-white/10 transition">
              <div className="text-3xl md:text-4xl font-bold font-display text-white">
                {m.prefix}<CountUp end={m.value} decimals={m.decimals ?? 0} duration={2.5} enableScrollSpy scrollSpyOnce />{m.suffix}
              </div>
              <div className="mt-2 text-sm text-white/70">{m.label}</div>
              <div className="mt-4 h-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-brand-foreground/80 animate-fade-up" style={{ width: "85%" }} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ANNUAL REPORT */}
      <Section eyebrow="Transparency" title="FY2025 Annual Report" subtitle="Full financial disclosure, governance updates, and a record of every program we touched this year.">
        <Card className="p-8 md:p-12 rounded-3xl border-brand/20 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-5">
              {["Clean Audit", "Shariah-Compliant", "SDG-Aligned", "Board Verified"].map((b) => (
                <span key={b} className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-soft text-brand-dark">{b}</span>
              ))}
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">A year of accountable, compassionate impact.</h3>
            <p className="mt-3 text-muted-foreground">Our annual report covers programs, financials, governance, and the lives changed in 2024–2025.</p>
          </div>
          <Button size="lg" className="rounded-full bg-brand text-brand-foreground hover:bg-brand-dark px-7 h-12 shadow-soft">
            <Download className="size-4" /> Download Report
          </Button>
        </Card>
      </Section>

      {/* LEADERSHIP */}
      <Section className="bg-soft-gradient" eyebrow="Leadership" title="The team behind the mission" center>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {team.map((p, i) => (
            <Card key={p.name} className="p-6 text-center rounded-2xl group hover:-translate-y-1 hover:shadow-soft transition-all">
              <div className="mx-auto size-20 rounded-full bg-hero-gradient text-brand-foreground grid place-items-center text-2xl font-bold font-display mb-4 group-hover:scale-105 transition">
                {p.name.split(" ").map((s) => s[0]).slice(1, 3).join("")}
              </div>
              <div className="font-semibold text-foreground">{p.name}</div>
              <div className="text-sm text-brand mt-1">{p.role}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section id="donate" className="relative py-24 md:py-32 overflow-hidden">
        <img src={cta} alt="" width={1920} height={1080} loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 to-brand/70" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold font-display">Together, We Can Build a Better Future</h2>
          <p className="mt-5 text-lg text-white/85 max-w-2xl mx-auto">Your support helps provide education, healthcare, and hope to underserved communities.</p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-brand-dark hover:bg-white/90 rounded-full px-8 h-12"><Heart className="size-4" /> Donate Now</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 bg-transparent border-white/60 text-white hover:bg-white hover:text-brand-dark">Partner With Us</Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Section eyebrow="Voices" title="Stories from the communities we serve" center>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="!pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <Card className="p-8 h-full rounded-3xl">
                <Quote className="size-8 text-brand/30" />
                <p className="mt-4 text-lg text-foreground/85 leading-relaxed font-display">"{t.quote}"</p>
                <div className="flex gap-1 mt-5 text-brand">
                  {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="font-semibold text-foreground">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Section>
    </>
  );
}
