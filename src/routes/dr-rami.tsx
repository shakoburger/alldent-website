import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import drImg from "@/assets/dr-rami.jpg";
import { Check } from "lucide-react";

export const Route = createFileRoute("/dr-rami")({
  head: () => ({
    meta: [
      { title: "Meet Dr. Rami Gilada, BDS — ALLDENT Family Dental" },
      {
        name: "description",
        content:
          "Dr. Rami Gilada, BDS — over 9 years of clinical experience providing comprehensive, personalized family dental care in Mississauga.",
      },
      { property: "og:title", content: "Meet Dr. Rami Gilada, BDS" },
      { property: "og:url", content: "/dr-rami" },
    ],
    links: [{ rel: "canonical", href: "/dr-rami" }],
  }),
  component: DrRamiPage,
});

function DrRamiPage() {
  return (
    <div>
      <section className="section-y">
        <div className="container-prose grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl gradient-gold opacity-30 blur-2xl" />
              <img
                src={drImg}
                alt="Dr. Rami Gilada, BDS"
                width={1024}
                height={1280}
                className="relative rounded-3xl shadow-elegant aspect-[4/5] object-cover w-full"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <span className="eyebrow">Meet Your Dentist</span>
            <h1 className="mt-4 font-display text-5xl md:text-6xl text-navy">
              Dr. Rami Gilada, <span className="italic">BDS</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Dr. Rami has more than 9 years of clinical experience providing
              comprehensive dental care. He believes in personalized treatment, honest
              communication, patient comfort, and helping families maintain healthy
              smiles using modern dentistry.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              His calm chair-side manner puts even the most nervous patients at ease —
              from young children at their first visit to adults exploring cosmetic or
              restorative options for the first time.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3 text-sm">
              {[
                "9+ years of clinical experience",
                "Comprehensive family dentistry",
                "Cosmetic & restorative expertise",
                "Implants, crowns & bridges",
                "Invisalign clear aligners",
                "Gentle children's dentistry",
              ].map((b) => (
                <div key={b} className="flex items-start gap-2">
                  <Check className="size-4 text-gold mt-0.5" /> {b}
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="rounded-full bg-navy text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-navy-soft transition"
              >
                Book a consultation
              </Link>
              <Link
                to="/services"
                className="rounded-full border border-navy text-navy px-7 py-3.5 text-sm font-medium hover:bg-navy hover:text-primary-foreground transition"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
