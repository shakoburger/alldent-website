import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES } from "@/lib/services-data";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Dental Services in Mississauga — ALLDENT" },
      {
        name: "description",
        content:
          "Family dentistry, cosmetic care, implants, Invisalign, root canals, emergency dental services and more in Mississauga.",
      },
      { property: "og:title", content: "Dental Services in Mississauga" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div>
      <section className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Our Services"
            title="Complete dental care under one roof"
            description="From preventive check-ups to advanced cosmetic and restorative treatments — modern dentistry that fits every member of your family."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="container-prose section-y space-y-20">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.slug}>
                <div
                  id={s.slug}
                  className="scroll-mt-28 grid lg:grid-cols-12 gap-10 items-start"
                >
                  <div className="lg:col-span-4 flex lg:flex-col items-start gap-4">
                    <div className="size-14 rounded-2xl gradient-navy text-primary-foreground grid place-items-center">
                      <Icon className="size-6" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl md:text-4xl text-navy">
                        {s.title}
                      </h2>
                      <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">
                        {s.short}
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-8 rounded-2xl border border-border bg-card p-8">
                    <p className="text-base leading-relaxed text-foreground/85">
                      {s.description}
                    </p>
                    <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
                      {[
                        "Personalized treatment plan",
                        "Comfortable, gentle techniques",
                        "Modern materials & equipment",
                        "Transparent pricing & honest advice",
                      ].map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check className="size-4 text-gold mt-0.5" /> {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      <Link
                        to="/book"
                        className="inline-flex rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-soft transition"
                      >
                        Book {s.title}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
