/* eslint-disable prettier/prettier */
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Section } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Al-Siraj Welfare Foundation" },
      { name: "description", content: "Get in touch with Al-Siraj Welfare Foundation in Lahore, Pakistan." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    toast.success("Thank you! We'll be in touch soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <section className="bg-soft-gradient pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-3">Contact</div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground max-w-3xl mx-auto">We'd love to hear from you.</h1>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-2 gap-10">
          <Card className="p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} />
              </div>
              <Button type="submit" className="rounded-full bg-brand text-brand-foreground hover:bg-brand-dark"><Send className="size-4" /> Send Message</Button>
            </form>
          </Card>

          <div className="space-y-5">
            <Card className="p-6 rounded-2xl flex gap-4">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0"><MapPin className="size-6" /></div>
              <div><div className="font-semibold text-foreground">Visit Us</div><div className="text-sm text-muted-foreground">17-Abid Majeed Road, Lahore Cantt, Lahore, Pakistan</div></div>
            </Card>
            <Card className="p-6 rounded-2xl flex gap-4">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0"><MapPin className="size-6" /></div>
              <div><div className="font-semibold text-foreground">Our Site</div><div className="text-sm text-muted-foreground">Al Siraj Welfare Foundation Chak No.241/JB Mangoana,Bhowana,Chiniot</div></div>
            </Card>
            <Card className="p-6 rounded-2xl flex gap-4">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0"><Phone className="size-6" /></div>
              <div><div className="font-semibold text-foreground">Call Us</div><div className="text-sm text-muted-foreground">042-36316430-31</div></div>
            </Card>
            <Card className="p-6 rounded-2xl flex gap-4">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center shrink-0"><Mail className="size-6" /></div>
              <div><div className="font-semibold text-foreground">Email Us</div><div className="text-sm text-muted-foreground break-all">alsirajwelfarefoundation@gmail.com</div></div>
            </Card>
            <Card className="p-6 rounded-2xl">
              <div className="font-semibold text-foreground mb-3">Follow our journey</div>
              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" aria-label="social" className="size-10 grid place-items-center rounded-full bg-brand-soft text-brand hover:bg-brand hover:text-brand-foreground transition-colors">
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </Card>
            <Card className="overflow-hidden rounded-2xl p-0 aspect-[16/10]">
              <iframe
                title="Al-Siraj Welfare Foundation location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=74.34%2C31.50%2C74.38%2C31.53&layer=mapnik"
                className="size-full border-0"
                loading="lazy"
              />
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
