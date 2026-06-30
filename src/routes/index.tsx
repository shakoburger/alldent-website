import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Phone,
  CalendarCheck,
  ShieldCheck,
  Cpu,
  HeartHandshake,
  Users,
  Siren,
  MapPin,
  Star,
  ArrowRight,
  Quote,
} from "lucide-react";
// heroImg moved into HeroVideo
import drRamiImg from "@/assets/dr-rami.jpg";
import familyImg from "@/assets/family-smiles.jpg";
import { SERVICES } from "@/lib/services-data";
import { SITE } from "@/lib/site";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { HeroVideo } from "@/components/site/HeroVideo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentist in Mississauga, Ontario | ALLDENT Family Dental — Dr. Rami Gilada" },
      {
        name: "description",
        content:
          "Trusted family dentist in Mississauga, Ontario, Canada. Cosmetic, implants, Invisalign and emergency care led by Dr. Rami Gilada. Serving Mississauga, Brampton, Etobicoke & Oakville. Book online.",
      },
      { name: "geo.region", content: "CA-ON" },
      { name: "geo.placename", content: "Mississauga, Ontario, Canada" },
      { name: "geo.position", content: "43.5890;-79.6441" },
      { name: "ICBM", content: "43.5890, -79.6441" },
      { property: "og:locale", content: "en_CA" },
      { property: "og:title", content: "ALLDENT Family Dental — Dentist in Mississauga, Ontario" },
      {
        property: "og:description",
        content:
          "Modern family dental care in Mississauga, Ontario, Canada. Personalized, comfortable, and welcoming for every member of your family.",
      },
      { property: "og:url", content: "https://alldent-smile-craft.lovable.app/" },
      { property: "og:image", content: "https://alldent-smile-craft.lovable.app/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://alldent-smile-craft.lovable.app/" }],
  }),
  component: HomePage,
});

const WHY = [
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    text: "Every treatment plan is tailored to your goals, comfort, and long-term oral health.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    text: "Digital imaging and contemporary materials for precise, minimally invasive care.",
  },
  {
    icon: ShieldCheck,
    title: "Comfortable Environment",
    text: "A calm, welcoming clinic designed to put nervous patients fully at ease.",
  },
  {
    icon: Users,
    title: "Family-Friendly Clinic",
    text: "Gentle, age-appropriate care for children, adults, and seniors — all under one roof.",
  },
  {
    icon: Siren,
    title: "Emergency Dental Care",
    text: "Same-day urgent appointments when you need fast, reassuring relief.",
  },
  {
    icon: MapPin,
    title: "Convenient Mississauga Location",
    text: "Easy access with parking, near major routes and family-friendly neighbourhoods.",
  },
];

function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* HERO — full-screen cinematic */}
      <section className="relative min-h-[92vh] flex items-center text-primary-foreground overflow-hidden">
        <HeroVideo />
        <div className="container-prose relative z-10 py-24 md:py-32">
          <div className="max-w-3xl space-y-7 text-center mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-1.5 text-[11px] uppercase tracking-[0.22em]"
            >
              <span className="size-1.5 rounded-full bg-gold" /> Mississauga, Ontario
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl leading-[1.02] text-balance"
            >
              Your Family's Smile, <br />
              <span className="italic text-gold">Our Priority.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="text-lg md:text-xl leading-relaxed text-white/90 max-w-2xl mx-auto text-balance"
            >
              Modern Family Dentistry in Mississauga, Ontario.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-3"
            >
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-gold text-gold-foreground px-8 py-4 text-sm font-medium hover:opacity-90 transition shadow-elegant"
              >
                <CalendarCheck className="size-4" /> Book Appointment
              </Link>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 backdrop-blur px-8 py-4 text-sm font-medium hover:bg-white/10 transition"
              >
                <Phone className="size-4" /> Call Now
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex items-center justify-center gap-3 pt-6 text-sm"
            >
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span className="text-white/80">Trusted by Mississauga families</span>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          aria-hidden
        >
          <div className="h-10 w-6 rounded-full border border-white/50 grid place-items-start p-1.5">
            <span className="block h-2 w-1 rounded-full bg-white/80" />
          </div>
        </motion.div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-border bg-background">
        <div className="container-prose py-10 grid sm:grid-cols-3 gap-8 text-center">
          {[
            { k: "9+", v: "Years of experience" },
            { k: "13", v: "Dental services" },
            { k: "5★", v: "Patient-rated care" },
          ].map((s, i) => (
            <Reveal key={s.v} delay={i * 0.05}>
              <div className="font-display text-4xl text-navy">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {s.v}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive dentistry, thoughtfully delivered"
            description="From preventive care to advanced cosmetic and restorative treatments — everything your family needs, in one calm, modern space."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* MEET DR RAMI */}
      <section className="section-y bg-muted/50">
        <div className="container-prose grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl gradient-gold opacity-30 blur-2xl" />
              <img
                src={drRamiImg}
                alt="Dr. Rami Gilada, BDS — Dentist at ALLDENT Family Dental"
                width={1024}
                height={1280}
                loading="lazy"
                className="relative rounded-3xl shadow-elegant aspect-[4/5] object-cover w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Meet Your Dentist</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-navy text-balance">
              Dr. Rami Gilada, <span className="italic">BDS</span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-muted-foreground">
              Dr. Rami has more than 9 years of clinical experience providing comprehensive
              dental care. He believes in personalized treatment, honest communication,
              patient comfort, and helping families maintain healthy smiles using modern
              dentistry.
            </p>
            <ul className="mt-7 space-y-3 text-sm">
              {[
                "Comprehensive family & cosmetic care",
                "Gentle, patient-first approach",
                "Modern equipment & techniques",
                "Honest, transparent treatment planning",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-gold" /> {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dr-rami"
                className="rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-soft transition"
              >
                Learn more about Dr. Rami
              </Link>
              <Link
                to="/book"
                className="rounded-full border border-navy text-navy px-6 py-3 text-sm font-medium hover:bg-navy hover:text-primary-foreground transition"
              >
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Why ALLDENT"
            title="Care that feels different the moment you arrive"
            description="Six reasons families across Mississauga choose ALLDENT as their dental home."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={w.title} delay={(i % 3) * 0.07}>
                  <div className="h-full rounded-2xl border border-border bg-card p-7 hover:shadow-elegant transition">
                    <div className="size-12 rounded-xl gradient-navy grid place-items-center text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-5 font-display text-2xl text-navy">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {w.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL TEASER */}
      <section className="section-y bg-navy text-primary-foreground relative overflow-hidden">
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="container-prose relative grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Quote className="size-10 text-gold mb-6" />
            <p className="font-display text-3xl md:text-4xl leading-snug text-balance">
              "Truly the most comfortable dental visit I've ever had. Dr. Rami took the
              time to explain everything and made my kids feel completely at ease."
            </p>
            <div className="mt-6 text-sm text-white/70">— Sarah M., Mississauga</div>
            <Link
              to="/testimonials"
              className="mt-8 inline-flex items-center gap-2 text-sm text-gold link-underline"
            >
              Read more patient stories <ArrowRight className="size-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-gold/30 via-transparent to-white/10 blur-xl" />
              <div className="absolute -bottom-6 -left-6 size-32 rounded-full bg-gold/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15 shadow-elegant">
                <img
                  src={familyImg}
                  alt="Smiling family — ALLDENT patients"
                  width={1400}
                  height={1600}
                  loading="lazy"
                  className="w-full h-full object-cover object-center aspect-[4/5]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* CTA */}
      <section className="section-y">
        <div className="container-prose">
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-10 md:p-16 text-center shadow-soft">
              <span className="eyebrow">Ready when you are</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl text-navy text-balance">
                Your healthiest smile starts with one appointment
              </h2>
              <p className="mt-5 max-w-2xl mx-auto text-muted-foreground">
                New patients are warmly welcomed. Same-day emergency appointments
                available — reach out and our team will take care of the rest.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  to="/book"
                  className="rounded-full bg-navy text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-navy-soft transition"
                >
                  Book Appointment
                </Link>
                <a
                  href={SITE.phoneHref}
                  className="rounded-full border border-navy text-navy px-7 py-3.5 text-sm font-medium hover:bg-navy hover:text-primary-foreground transition"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
