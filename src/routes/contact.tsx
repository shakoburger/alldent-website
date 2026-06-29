import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/site/SectionHeader";
import { submitContact } from "@/lib/forms.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ALLDENT Family Dental — Mississauga" },
      {
        name: "description",
        content:
          "Call, email or visit ALLDENT Family Dental in Mississauga. We respond quickly and welcome new patients.",
      },
      { property: "og:title", content: "Contact ALLDENT Family Dental" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(5, "Please add a short message").max(4000),
});
type FormVals = z.infer<typeof schema>;

function ContactPage() {
  const send = useServerFn(submitContact);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormVals>({ resolver: zodResolver(schema) });

  const onSubmit = async (vals: FormVals) => {
    try {
      await send({ data: vals });
      toast.success("Message sent — we'll be in touch shortly.");
      setDone(true);
      reset();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      toast.error(msg);
    }
  };

  return (
    <div>
      <section className="section-y">
        <div className="container-prose">
          <SectionHeader
            eyebrow="Contact"
            title="We'd love to hear from you"
            description="Reach out with any question — about a treatment, your insurance, or just to say hello."
          />

          <div className="mt-14 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-border bg-card p-7 space-y-5">
                {[
                  { Icon: MapPin, label: "Address", value: SITE.fullAddress },
                  {
                    Icon: Phone,
                    label: "Phone",
                    value: SITE.phone,
                    href: SITE.phoneHref,
                  },
                  {
                    Icon: Mail,
                    label: "Email",
                    value: SITE.email,
                    href: `mailto:${SITE.email}`,
                  },
                ].map((it) => (
                  <div key={it.label} className="flex items-start gap-3">
                    <div className="size-10 rounded-xl gradient-navy text-primary-foreground grid place-items-center">
                      <it.Icon className="size-4" strokeWidth={1.6} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {it.label}
                      </div>
                      {it.href ? (
                        <a className="text-navy hover:text-gold transition" href={it.href}>
                          {it.value}
                        </a>
                      ) : (
                        <div className="text-navy">{it.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-border bg-card p-7">
                <div className="flex items-center gap-2 text-navy mb-3">
                  <Clock className="size-4" /> <span className="font-medium">Business Hours</span>
                </div>
                <ul className="text-sm divide-y divide-border">
                  {SITE.hours.map((h) => (
                    <li key={h.day} className="flex justify-between py-2.5">
                      <span className="text-muted-foreground">{h.day}</span>
                      <span className="text-foreground">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              {done ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-border bg-card p-10 text-center"
                >
                  <div className="mx-auto size-16 rounded-full gradient-gold grid place-items-center">
                    <Send className="size-6 text-navy" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-navy">Message received</h3>
                  <p className="mt-2 text-muted-foreground">
                    Thank you for reaching out. Our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setDone(false)}
                    className="mt-6 text-sm text-navy link-underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="rounded-2xl border border-border bg-card p-7 md:p-9 space-y-5"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Your Name" error={errors.name?.message}>
                      <input
                        {...register("name")}
                        className="field-input"
                        placeholder="Jane Doe"
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message}>
                      <input
                        {...register("email")}
                        type="email"
                        className="field-input"
                        placeholder="you@example.com"
                      />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Phone (optional)" error={errors.phone?.message}>
                      <input
                        {...register("phone")}
                        className="field-input"
                        placeholder="(905) 270-1199"
                      />
                    </Field>
                    <Field label="Subject (optional)" error={errors.subject?.message}>
                      <input
                        {...register("subject")}
                        className="field-input"
                        placeholder="General enquiry"
                      />
                    </Field>
                  </div>
                  <Field label="Message" error={errors.message?.message}>
                    <textarea
                      {...register("message")}
                      rows={5}
                      className="field-input resize-none"
                      placeholder="How can we help?"
                    />
                  </Field>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-navy text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-navy-soft transition disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="size-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-14 rounded-3xl overflow-hidden border border-border shadow-soft aspect-[16/9]">
            <iframe
              title="ALLDENT location map"
              src={SITE.mapEmbed}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <style>{`
        .field-input {
          width: 100%;
          background: var(--color-background);
          border: 1px solid var(--color-border);
          color: var(--color-foreground);
          border-radius: 0.75rem;
          padding: 0.85rem 1rem;
          font-size: 0.95rem;
          transition: border-color .2s ease, box-shadow .2s ease;
        }
        .field-input:focus {
          outline: none;
          border-color: var(--color-navy);
          box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-navy) 12%, transparent);
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
