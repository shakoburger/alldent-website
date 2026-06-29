import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { ShieldCheck, Award, Sparkles, HeartHandshake } from "lucide-react";
import clinicImg from "@/assets/hero-clinic.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ALLDENT Family Dental — Mississauga" },
      {
        name: "description",
        content:
          "Learn about ALLDENT Family Dental, a modern Mississauga dental clinic focused on personalized, comfortable, family-friendly care.",
      },
      { property: "og:title", content: "About ALLDENT Family Dental" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="section-y">
        <div className="container-prose grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow">About ALLDENT</span>
            <h1 className="mt-4 font-display text-5xl md:text-6xl text-navy text-balance">
              A modern dental home for Mississauga families
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              ALLDENT Family Dental was created around a simple idea — that great
              dentistry should feel calm, personal, and genuinely caring. From the moment
              you arrive, every detail is designed to put you at ease, so you can focus
              on what matters: a lifetime of healthy, confident smiles.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We blend modern techniques and equipment with an old-fashioned commitment
              to listening. Whether it's a routine cleaning, a cosmetic transformation,
              or urgent care, you'll receive honest guidance and treatment that's right
              for you.
            </p>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <img
              src={clinicImg}
              alt="ALLDENT Family Dental clinic in Mississauga"
              width={1600}
              height={1200}
              loading="lazy"
              className="rounded-3xl shadow-elegant aspect-[4/5] object-cover w-full"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-muted/50">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Our Values"
            title="What guides every visit"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HeartHandshake, t: "Compassion", d: "Care delivered with empathy and warmth." },
              { icon: ShieldCheck, t: "Honesty", d: "Transparent recommendations — never up-sold." },
              { icon: Sparkles, t: "Excellence", d: "Modern techniques and beautifully crafted results." },
              { icon: Award, t: "Long-term focus", d: "Prevention-first dentistry that lasts a lifetime." },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.t} delay={i * 0.05}>
                  <div className="rounded-2xl bg-card border border-border p-7 h-full">
                    <div className="size-12 rounded-xl gradient-navy text-primary-foreground grid place-items-center">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-display text-xl text-navy mt-5">{v.t}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-prose text-center">
          <SectionHeader
            eyebrow="Visit us"
            title="We'd love to meet your family"
            description="Schedule your first visit and discover what calm, modern dentistry feels like."
          />
          <div className="mt-8">
            <Link
              to="/book"
              className="inline-flex items-center rounded-full bg-navy text-primary-foreground px-8 py-3.5 text-sm font-medium hover:bg-navy-soft transition"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
