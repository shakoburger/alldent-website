import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — ALLDENT Family Dental Mississauga" },
      {
        name: "description",
        content:
          "Frequently asked questions about appointments, insurance, emergencies and treatments at ALLDENT Family Dental in Mississauga.",
      },
      { property: "og:title", content: "ALLDENT FAQ" },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

const FAQS = [
  {
    q: "Are you accepting new patients?",
    a: "Yes — ALLDENT warmly welcomes new patients of all ages. You can book online or call us, and our team will guide you through your first visit.",
  },
  {
    q: "Do you accept insurance?",
    a: "We work with most major Canadian dental insurance providers and can submit claims on your behalf. Bring your insurance details to your first visit and we'll handle the rest.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "Call us immediately at (905) 270-1199. We reserve same-day appointments for emergencies like severe pain, broken teeth, or lost crowns.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "Most patients benefit from a check-up and cleaning every 6 months. Dr. Rami may suggest a custom schedule depending on your oral health needs.",
  },
  {
    q: "Is teeth whitening safe?",
    a: "Yes — professional whitening supervised by your dentist is safe and effective. We offer both in-office and custom take-home options.",
  },
  {
    q: "How long does Invisalign take?",
    a: "Treatment length depends on your case, but most patients complete Invisalign within 6–18 months. Dr. Rami will share a personalized timeline at your consultation.",
  },
  {
    q: "Do you treat children?",
    a: "Absolutely. We provide gentle, age-appropriate dental care for children, building positive habits and trust from the earliest visits.",
  },
  {
    q: "Where are you located?",
    a: "We're conveniently located in Mississauga, Ontario, with parking and easy access from major routes.",
  },
];

function FAQPage() {
  return (
    <section className="section-y">
      <div className="container-prose">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers to common questions"
          description="If you don't see what you're looking for, our team is happy to help — just call or send us a message."
        />
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-6 last:border-b"
              >
                <AccordionTrigger className="font-display text-lg text-navy hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
