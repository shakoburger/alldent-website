import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Patient Testimonials — ALLDENT Family Dental" },
      {
        name: "description",
        content:
          "Read what Mississauga patients say about Dr. Rami and the ALLDENT Family Dental team.",
      },
      { property: "og:title", content: "ALLDENT Patient Testimonials" },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const REVIEWS = [
  {
    name: "Sarah M.",
    text: "Truly the most comfortable dental visit I've ever had. Dr. Rami took the time to explain everything and made my kids feel completely at ease.",
    role: "Family patient",
  },
  {
    name: "James T.",
    text: "Booked an emergency appointment on a Saturday. Seen quickly, treated with care, and the pain was gone the same day. Highly recommend ALLDENT.",
    role: "Emergency visit",
  },
  {
    name: "Priya K.",
    text: "I'm halfway through Invisalign with Dr. Rami — the results are already incredible. The whole team is warm, professional, and genuinely caring.",
    role: "Invisalign patient",
  },
  {
    name: "Michael B.",
    text: "Beautiful, calming clinic and zero judgement after years of avoiding the dentist. They built a plan with me, not for me.",
    role: "Returning patient",
  },
  {
    name: "Linda H.",
    text: "Hands down the best dentist in Mississauga. My whole family comes here now, including my parents and our two kids.",
    role: "Family patient",
  },
];

function TestimonialsPage() {
  const [i, setI] = useState(0);
  const prev = () => setI((p) => (p - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setI((p) => (p + 1) % REVIEWS.length);
  const r = REVIEWS[i];

  return (
    <div>
      <section className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Testimonials"
            title="Loved by Mississauga families"
            description="Real words from real patients who trust ALLDENT with their smiles."
          />

          <div className="mt-14 relative max-w-3xl mx-auto">
            <div className="rounded-3xl border border-border bg-card p-8 md:p-14 shadow-elegant relative overflow-hidden">
              <Quote className="absolute -top-2 -left-2 size-24 text-accent/70" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                >
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-display text-2xl md:text-3xl text-navy leading-snug text-balance">
                    "{r.text}"
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="size-12 rounded-full gradient-navy text-primary-foreground grid place-items-center font-display text-lg">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={prev}
                aria-label="Previous"
                className="size-11 rounded-full border border-border bg-card grid place-items-center hover:bg-navy hover:text-primary-foreground transition"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex gap-2">
                {REVIEWS.map((_, k) => (
                  <button
                    key={k}
                    onClick={() => setI(k)}
                    aria-label={`Go to testimonial ${k + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      k === i ? "w-8 bg-navy" : "w-4 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next"
                className="size-11 rounded-full border border-border bg-card grid place-items-center hover:bg-navy hover:text-primary-foreground transition"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
